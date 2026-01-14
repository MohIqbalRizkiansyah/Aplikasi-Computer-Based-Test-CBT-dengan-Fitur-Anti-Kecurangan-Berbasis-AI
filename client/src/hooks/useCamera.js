// Custom Hooks - Logic akses webcam
import { useEffect, useRef } from 'react';

const useCamera = () => {
    const videoRef = useRef(null);

    useEffect(() => {
        // Implement camera access logic
    }, []);

    return { videoRef };
};

export default useCamera;
