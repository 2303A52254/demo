// Singleton Class
class Singleton {
    constructor() {
        // If instance already exists, return it
        if (Singleton.instance) {
            return Singleton.instance;
        }

        // Else create new instance
        this.timeCreated = new Date().toLocaleTimeString();
        Singleton.instance = this;
    }

    getInfo() {
        return "Singleton instance created at: " + this.timeCreated;
    }
}

// Button event listener
document.getElementById("createBtn").addEventListener("click", () => {
    const obj = new Singleton();
    document.getElementById("output").innerHTML = obj.getInfo();
});
