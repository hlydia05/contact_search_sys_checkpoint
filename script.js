// ============================================
// 1. Contact Class
// ============================================
class Contact {
    constructor(name, phone) {
        this.name = name;
        this.phone = phone;
    }
}

// ============================================
// 2. Doubly Linked List Node
// ============================================
class Node {
    constructor(contact) {
        this.contact = contact;  // contact object
        this.prev = null;
        this.next = null;
    }
}

// ============================================
// 3. Doubly Linked List (for forward/backward traversal)
// ============================================
class DoublyLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.size = 0;
    }

    // Add contact to the end of the list
    append(contact) {
        const newNode = new Node(contact);
        
        if (!this.head) { // if head is null (linked list is empty)
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail.next = newNode;
            newNode.prev = this.tail;
            this.tail = newNode;
        }
        this.size++;
        return newNode;
    }

    // Display contacts forward
    displayForward() {
        if (!this.head) {
            console.log("No contacts found.");
            return [];
        }
        
        const contacts = [];
        let current = this.head;
        while (current) {
            console.log(`${current.contact.name} : ${current.contact.phone}`);
            contacts.push(current.contact);
            current = current.next;
        }
        return contacts;
    }

    // Display contacts backward
    displayBackward() {
        if (!this.tail) { // if tail is null (linked list is empty)
            console.log("No contacts found.");
            return [];
        }
        
        const contacts = [];
        let current = this.tail;
        while (current) {
            console.log(`${current.contact.name} : ${current.contact.phone}`);
            contacts.push(current.contact);
            current = current.prev;
        }
        return contacts;
    }

    // Get all contacts (for iteration)
    getAllContacts() {
        const contacts = [];
        let current = this.head;
        while (current) {
            contacts.push(current.contact);
            current = current.next;
        }
        return contacts;
    }
}

// ============================================
// 4. Naive String Matching (Substring Search)
// ============================================
class StringMatcher {
    // Naive algorithm: O(n * m)
    static naiveSearch(text, pattern) {
        if (!pattern || pattern.length === 0) return [];
        if (!text || text.length === 0) return [];
        
        const matches = [];
        const n = text.length;
        const m = pattern.length;
        
        for (let i = 0; i <= n - m; i++) {
            let j;
            for (j = 0; j < m; j++) {
                if (text[i + j].toLowerCase() !== pattern[j].toLowerCase()) {
                    break;
                }
            }
            if (j === m) {
                matches.push(i);
            }
        }
        return matches;
    }
    
    // Check if pattern exists in text (case-insensitive)
    static contains(text, pattern) {
        const matches = this.naiveSearch(text, pattern);
        return matches.length > 0;
    }
}

// ============================================
// 5. Contact Management System
// ============================================
class ContactManager {
    constructor() {
        this.contactList = new DoublyLinkedList();  // Store contacts in DLL
        this.hashTable = new Map();                  // name -> Contact object
    }
    
    // Add a new contact
    addContact(name, phone) {
        // Validate input
        if (!name || name.trim() === "") {
            console.log("Error: Name cannot be empty.");
            return false;
        }
        
        if (!phone || phone.trim() === "") {
            console.log("Error: Phone number cannot be empty.");
            return false;
        }
        
        // Check for duplicate name
        if (this.hashTable.has(name)) {
            console.log(`Error: Contact "${name}" already exists.`);
            return false;
        }
        
        // Create new contact
        const contact = new Contact(name, phone);
        
        // Add to doubly linked list
        this.contactList.append(contact);
        
        // Add to hash table (same object reference)
        this.hashTable.set(name, contact);
        
        console.log(`Contact "${name}" added successfully.`);
        return true;
    }
    
    // Search by substring using Naive string matching
    searchByKeyword(keyword) {
        if (!keyword || keyword.trim() === "") {
            console.log("Please enter a valid search keyword.");
            return [];
        }
        
        const results = [];
        const allContacts = this.contactList.getAllContacts();
        
        for (const contact of allContacts) {
            if (StringMatcher.contains(contact.name, keyword)) {
                results.push(contact);
            }
        }
        
        if (results.length === 0) {
            console.log(`No contacts found matching keyword: "${keyword}"`);
        } else {
            console.log(`Found ${results.length} contact(s) matching "${keyword}":`);
            results.forEach(contact => {
                console.log(`  ✓ ${contact.name} : ${contact.phone}`);
            });
        }
        
        return results;
    }
    
    // Search by exact name using hash table (O(1) average)
    searchByName(name) {
        if (!name || name.trim() === "") {
            console.log("Please enter a valid name.");
            return null;
        }
        
        const contact = this.hashTable.get(name);
        
        if (contact) {
            console.log(`Found: ${contact.name} : ${contact.phone}`);
            return contact;
        } else {
            console.log(`No contact found with name: "${name}"`);
            return null;
        }
    }
    
    // Display all contacts forward
    displayForward() {
        console.log("\n=== Contacts (Forward Order) ===");
        this.contactList.displayForward();
        console.log("================================\n");
    }
    
    // Display all contacts backward
    displayBackward() {
        console.log("\n=== Contacts (Backward Order) ===");
        this.contactList.displayBackward();
        console.log("================================\n");
    }
    
    // Get statistics about the system
    getStats() {
        console.log(`\n=== System Stats ===`);
        console.log(`Total contacts: ${this.contactList.size}`);
        console.log(`Hash table size: ${this.hashTable.size}`);
        console.log(`DLL size: ${this.contactList.size}`);
        console.log(`Memory: Each contact stored ONCE, referenced in both structures`);
        console.log(`==================\n`);
    }
}

// ============================================
// 6. Text Menu Interface
// ============================================
class Menu {
    constructor() {
        this.manager = new ContactManager();
        this.running = true;
    }
    
    displayMenu() {
        console.log("\n" + "=".repeat(40));
        console.log("     CONTACT MANAGEMENT SYSTEM");
        console.log("=".repeat(40));
        console.log("1. Add Contact");
        console.log("2. Search by Keyword (Substring)");
        console.log("3. Search by Exact Name (Hash Table)");
        console.log("4. View All Contacts (Forward)");
        console.log("5. View All Contacts (Backward)");
        console.log("6. View System Stats");
        console.log("7. Exit");
        console.log("=".repeat(40));
    }
    
    async getInput(prompt) {
        // For Node.js
        if (typeof global !== 'undefined' && global.process && global.process.stdin) {
            const readline = require('readline');
            const rl = readline.createInterface({
                input: process.stdin,
                output: process.stdout
            });
            
            return new Promise((resolve) => {
                rl.question(prompt, (answer) => {
                    rl.close();
                    resolve(answer);
                });
            });
        } 
        // For browser
        else {
            return prompt(prompt);
        }
    }
    
    async run() {
        // Sample data for demonstration
        this.manager.addContact("Alice", "1234567890");
        this.manager.addContact("Bob", "0987654321");
        this.manager.addContact("Charlie", "5551234567");
        this.manager.addContact("Alberto", "4445556666");
        
        console.log("\n📞 Welcome to Contact Management System!");
        console.log("Sample contacts have been pre-loaded.\n");
        
        while (this.running) {
            this.displayMenu();
            const option = await this.getInput("Enter your choice: ");
            
            switch(option) {
                case "1":
                    const name = await this.getInput("Enter name: ");
                    const phone = await this.getInput("Enter phone number: ");
                    this.manager.addContact(name, phone);
                    break;
                    
                case "2":
                    const keyword = await this.getInput("Enter search keyword: ");
                    this.manager.searchByKeyword(keyword);
                    break;
                    
                case "3":
                    const exactName = await this.getInput("Enter exact name: ");
                    this.manager.searchByName(exactName);
                    break;
                    
                case "4":
                    this.manager.displayForward();
                    break;
                    
                case "5":
                    this.manager.displayBackward();
                    break;
                    
                case "6":
                    this.manager.getStats();
                    break;
                    
                case "7":
                    console.log("\n👋 Goodbye!");
                    this.running = false;
                    break;
                    
                default:
                    console.log("Invalid option. Please enter 1-7.");
            }
        }
    }
}

// ============================================
// 7. Run the Application
// ============================================
if (typeof require !== 'undefined' && require.main === module) {
    // Node.js environment
    const menu = new Menu();
    menu.run().catch(console.error);
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Contact, ContactManager, DoublyLinkedList, StringMatcher, Menu };
}
