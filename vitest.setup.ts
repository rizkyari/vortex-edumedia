// Mock localStorage
Object.defineProperty(global, 'localStorage', {
    value: {
        store: {} as Record<string, string>,
        getItem(key: string) {
            return this.store[key] || null
        },
        setItem(key: string, value: string) {
            this.store[key] = value
        },
        clear() {
            this.store = {}
        },
        removeItem(key: string) {
            delete this.store[key]
        },
    },
})
