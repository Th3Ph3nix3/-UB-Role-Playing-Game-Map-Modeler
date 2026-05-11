import React from "react";

/**
 * 
 * @param src Image source
 * @returns returns an image object containing the img source and info
 */
export function useImage(src: string | null) {

    // Object containing the img source (url) et sa taille
    const [newImg, setNewImg] = React.useState<{ url: string, imgSize: { width: number, height: number } }>({ url: "", imgSize: { width: 0, height: 0 } });

    React.useEffect(() => {

        if (!src) {
            setNewImg({ url: "", imgSize: { width: 0, height: 0 } });
            return;
        }

        const img = new Image();
        img.src = src + "?t=" + Date.now();

        // When the img is loaded, we get it's dimension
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