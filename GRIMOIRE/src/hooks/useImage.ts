import { useEffect, useState } from "react";

export function useImage(src: string | null) {
    const [newImg, setNewImg] = useState<{ url: string, imgSize: { width: number, height: number } }>({ url: "", imgSize: { width: 0, height: 0 } });

    useEffect(() => {
        if (!src) {
            setNewImg({ url: "", imgSize: { width: 0, height: 0 } });
            return;
        }

        const img = new Image();
        img.src = src + "?t=" + Date.now();

        img.onload = () => {
            setNewImg({
                url: src,
                imgSize: { width: img.naturalWidth, height: img.naturalHeight },
            });
        };

        img.onerror = () => {
            console.error("Erreur chargement image:", src);
            setNewImg({ url: "", imgSize: { width: 0, height: 0 } });
        };

        return () => {
            if (src.startsWith("blob:")) {
                URL.revokeObjectURL(src);
            }
        };
    }, [src]);

    return newImg;
}