/**
 * Katsuma's Ghost Mode
 * Locally hide users from member lists and chat.
 *
 * Commands:
 *   ghost.add("username")    - Hide a user
 *   ghost.remove("username") - Unhide a user
 *   ghost.list()            - List hidden users
 *   ghost.clear()           - Clear all
 */

(function() {
    const STORAGE_KEY = 'katsuma_ghost_users';

    // Helpers
    const getUsers = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    const saveUsers = (users) => localStorage.setItem(STORAGE_KEY, JSON.stringify(users));

    // Core hide function
    const hide = (users) => {
        document.querySelectorAll('[class*="member"], [class*="message"], [class*="chat"]').forEach(el => {
            const name = el.innerText;
            if (users.some(u => name.includes(u))) {
                el.style.display = 'none';
            }
        });
    };

    // API
    window.ghost = {
        add: (user) => {
            const users = getUsers();
            if (!users.includes(user)) {
                users.push(user);
                saveUsers(users);
                hide(users);
                console.log(`Ghosted: ${user}`);
            }
        },
        remove: (user) => {
            const users = getUsers().filter(u => u !== user);
            saveUsers(users);
            location.reload();
            console.log(`Unghosted: ${user}`);
        },
        list: () => console.log('Ghosted Users:', getUsers()),
        clear: () => {
            localStorage.removeItem(STORAGE_KEY);
            location.reload();
        }
    };

    // Init
    hide(getUsers());
    console.log('Ghost Mode Active. ghost.add("user"), ghost.list(), ghost.clear()');
})();
