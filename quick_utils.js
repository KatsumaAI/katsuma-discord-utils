/**
 * Katsuma's Quick Utils
 * Fast access to common Discord data.
 */

(function() {
    // Helper to find module by export
    const findModule = (exportName) => {
        const modules = Object.values(webpackChunkdiscord_app.push([[Math.random()], {}, (r) => r]));
        return modules.find(m => m.exports && Object.keys(m.exports).some(k => k.includes(exportName)));
    };

    window.utils = {
        /** Get current user info */
        me: () => {
            const m = findModule('getCurrentUser');
            console.log(m ? m.exports.getCurrentUser() : 'Module not found');
        },

        /** Get current channel ID */
        channel: () => {
            const match = location.pathname.match(/\/channels\/(?:\d+)\/(\d+)/);
            console.log(match ? match[1] : 'Not in a channel');
        },

        /** Copy current channel ID */
        copyChannel: () => {
            const match = location.pathname.match(/\/channels\/(?:\d+)\/(\d+)/);
            if (match) {
                navigator.clipboard.writeText(match[1]);
                console.log('Copied channel ID:', match[1]);
            }
        },

        /** Mark all read */
        readAll: () => {
            const m = findModule('markAllAsRead');
            if (m) { m.exports.markAllAsRead(); console.log('Marked all read'); }
        }
    };

    console.log('Quick Utils: utils.me(), utils.channel(), utils.copyChannel(), utils.readAll()');
})();
