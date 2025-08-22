import React from "react";
import ReactDOM from "react-dom";

function BottomSheet ({ isOpen, onClose, children }) {
    if (!isOpen) return null;

    // inject the component elements in the modal-root
    return ReactDOM.createPortal(
        <div className="sheet-overlay" onClick={onClose}>
            <div
                className="sheet-container"
                // make clicking on the children possible
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sheet-handle"></div>
                {children}
            </div>
        </div>,
        document.getElementById("modal-root")
    );
};

export default BottomSheet;
