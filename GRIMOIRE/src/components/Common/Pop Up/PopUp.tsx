import { createPortal } from 'react-dom';
import * as Icons from '@components/Common/SVG/index'

import './PopUp.css'

interface PopupProps {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
}

export function Popup({ isOpen, onClose, children }: PopupProps) {
    if (!isOpen) return null;

    return createPortal(
            <div className='popup-overlay' onClick={onClose}>
                <div className='popup-content' onClick={e => e.stopPropagation()}>
                    <button className='popup-back' onClick={onClose}>
                        <Icons.Discard />
                    </button>
                    {children}
                </div>
            </div>,
            document.body
    );
}