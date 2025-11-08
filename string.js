// string.js
const client = require("./client");

async function init() {
    try {
        const result = await client.get('user:1');
        console.log(result); // should print "mimohshukla"
    } catch (err) {
        console.error("Error:", err);
    } finally {
        client.quit();
    }
}

init();
