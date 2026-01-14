// Custom Hooks - Auth
import { useState, useEffect } from 'react';

const useAuth = () => {
    // Implement auth logic
    const [user, setUser] = useState(null);
    return { user };
};

export default useAuth;
