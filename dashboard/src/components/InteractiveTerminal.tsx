"use client";

import { useEffect, useRef } from "react";
import { Terminal } from "xterm";
import { FitAddon } from "xterm-addon-fit";
import "xterm/css/xterm.css";

interface InteractiveTerminalProps {
    onCommand?: (command: string) => void;
    welcomeMessage?: string;
}

export default function InteractiveTerminal({ onCommand, welcomeMessage }: InteractiveTerminalProps) {
    const terminalRef = useRef<HTMLDivElement>(null);
    const xtermRef = useRef<Terminal | null>(null);
    const commandBuffer = useRef<string>("");

    useEffect(() => {
        if (!terminalRef.current) return;

        // Inicializar xterm
        const term = new Terminal({
            cursorBlink: true,
            theme: {
                background: "#0a0a0c",
                foreground: "#a1a1aa",
                cursor: "#6366f1",
                selectionBackground: "#312e81",
            },
            fontSize: 12,
            fontFamily: "var(--font-geist-mono)",
            convertEol: true,
        });

        const fitAddon = new FitAddon();
        term.loadAddon(fitAddon);

        term.open(terminalRef.current);
        fitAddon.fit();

        if (welcomeMessage) {
            term.writeln(welcomeMessage);
        }
        term.write("\r\n$ ");

        term.onData((data) => {
            const code = data.charCodeAt(0);

            if (code === 13) { // Enter
                const command = commandBuffer.current.trim();
                term.write("\r\n");
                if (command) {
                    executeCommand(command, term);
                } else {
                    term.write("$ ");
                }
                commandBuffer.current = "";
            } else if (code === 127) { // Backspace
                if (commandBuffer.current.length > 0) {
                    commandBuffer.current = commandBuffer.current.slice(0, -1);
                    term.write("\b \b");
                }
            } else {
                commandBuffer.current += data;
                term.write(data);
            }
        });

        xtermRef.current = term;

        const handleResize = () => fitAddon.fit();
        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
            term.dispose();
        };
    }, []);

    const executeCommand = async (command: string, term: Terminal) => {
        try {
            const res = await fetch("/api/terminal/exec", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ command }),
            });

            const data = await res.json();

            if (data.stdout) {
                term.writeln(data.stdout);
            }
            if (data.stderr) {
                term.writeln(`\x1b[31m${data.stderr}\x1b[0m`);
            }
            if (data.error) {
                term.writeln(`\x1b[31mError: ${data.error}\x1b[0m`);
            }
        } catch (err: any) {
            term.writeln(`\x1b[31mError de conexión: ${err.message}\x1b[0m`);
        } finally {
            term.write("$ ");
            if (onCommand) onCommand(command);
        }
    };

    return (
        <div className="flex-1 bg-[#0a0a0c] p-2 overflow-hidden">
            <div ref={terminalRef} className="h-full w-full" />
        </div>
    );
}
