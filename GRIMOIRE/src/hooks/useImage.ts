import { useEffect, useState } from "react";

export function useImage(src: string) {
    const [newImg, setNewImg] = useState<{url: string, imgSize: { width: number, height: number }}>({url: "", imgSize: { width: 0, height: 0 }});

    useEffect(() => {
        if (!src) return;

        const img = new Image();
        img.src = src;

        img.onload = () => {
            setNewImg({ url: img.src, imgSize: { width: img.naturalWidth, height: img.naturalHeight }})
            URL.revokeObjectURL(src);
        };

        return () => {
            img.onload = null;
        };
    }, [src]);

    return newImg;
}