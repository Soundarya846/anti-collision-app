// Mock Firebase implementation
// This simulates the behavior of Firebase Auth and Firestore

export const auth = {
    currentUser: null,
    signInWithEmailAndPassword: async (email, password) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email && password) {
                    auth.currentUser = { email, uid: 'mock-uid-123', displayName: 'Demo User' };
                    resolve({ user: auth.currentUser });
                } else {
                    reject(new Error('Invalid credentials'));
                }
            }, 1000);
        });
    },
    createUserWithEmailAndPassword: async (email, password) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                auth.currentUser = { email, uid: 'mock-uid-new', displayName: 'New User' };
                resolve({ user: auth.currentUser });
            }, 1000);
        });
    },
    signOut: async () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                auth.currentUser = null;
                resolve();
            }, 500);
        });
    },
    onAuthStateChanged: (callback) => {
        // Basic mock implementation
        setTimeout(() => callback(auth.currentUser), 100);
        return () => { }; // Unsubscribe function
    }
};

export const firestore = {
    collection: (collectionName) => {
        return {
            add: (data) => Promise.resolve({ id: 'mock-doc-id-' + Math.random() }),
            doc: (id) => ({
                set: (data) => Promise.resolve(),
                get: () => Promise.resolve({ exists: true, data: () => ({ ...data }) }),
                update: (data) => Promise.resolve()
            }),
            get: () => Promise.resolve({
                docs: [
                    { id: '1', data: () => ({ date: new Date().toISOString(), alertCount: 2, duration: '25 mins' }) },
                    { id: '2', data: () => ({ date: new Date().toISOString(), alertCount: 0, duration: '15 mins' }) }
                ]
            })
        };
    }
};
