import React, { useState, useRef, useEffect } from "react";
import Sidebar from "./Sidebar";

// Agrega 'selected' y 'setSelected' a las props
const ResizableSidebar = ({ hovered, selected, setFlyTo, setSelected }) => {
    const [isResizing, setIsResizing] = useState(false);
    const [sidebarWidth, setSidebarWidth] = useState(300);
    const sidebarRef = useRef(null);

    // ... (El resto del código del useEffect y los manejadores es el mismo) ...

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (isResizing) {
                const newWidth = window.innerWidth - e.clientX;
                setSidebarWidth(Math.max(300, Math.min(500, newWidth)));
            }
        };

        const handleMouseUp = () => {
            setIsResizing(false);
        };

        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseup", handleMouseUp);

        return () => {
            document.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mouseup", handleMouseUp);
        };
    }, [isResizing]);

    const handleMouseDown = (e) => {
        e.preventDefault();
        setIsResizing(true);
    };
    
    return (
        <div
            ref={sidebarRef}
            className="resizable-sidebar"
            style={{ width: `${sidebarWidth}px` }}
        >
            <div className="resizer" onMouseDown={handleMouseDown}></div>
            {/* Pasa las props 'selected' y 'setSelected' al componente Sidebar */}
            <Sidebar
                hovered={hovered}
                selected={selected}
                setFlyTo={setFlyTo}
                setSelected={setSelected}
            />
        </div>
    );
};

export default ResizableSidebar;