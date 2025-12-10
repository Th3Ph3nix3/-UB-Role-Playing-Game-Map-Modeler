import { useEffect, useState } from "react";

export function useImage(src: string) {
    const [loadedSrc, setLoadedSrc] = useState<string>("");
    const [imgSize, setImgSize] = useState<{ width: number; height: number }>({ width: 0, height: 0 });

    useEffect(() => {
        if (!src) return;

        const img = new Image();
        img.src = src;

        img.onload = () => {
            setLoadedSrc(img.src);
            setImgSize({ width: img.naturalWidth, height: img.naturalHeight });
        };

        return () => {
            img.onload = null;
        };
    }, [src]);

    return { src: loadedSrc, imgSize };
}