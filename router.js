const fs = require('fs');

function reqHandler(req, res) {
    const url = req.url;
    const method = req.method;

    // Serve the form
    if (url === '/') {
        res.setHeader('Content-Type', 'text/html');
        res.end(`
            <form action="/message" method="POST">
                <label>Name:</label>
                <input type="text" name="username" />
                <button type="submit">Add</button>
            </form>
        `);
    }

    // Handle form submission
    if (url === '/message' && method === 'POST') {
        const body = [];

        // 'data' event: triggered when a chunk of data arrives
        req.on('data', (chunk) => {
            console.log(chunk.toString())
            body.push(chunk); // push chunks into array
        });

        // 'end' event: triggered when all data is received
        req.on('end', () => {
            const parsedBody = Buffer.concat(body).toString();
            // parsedBody looks like: "username=Leelanand"
            const message = parsedBody.split('=')[1];

            // Write the message to a file
            fs.writeFile('message.txt', message, (err) => {
                if (err) {
                    console.error('Error writing file:', err);
                }

                // Redirect to read page (status 302)
                res.statusCode = 302;
                res.setHeader('Location', '/read');
                return res.end();
            });
        });
    }
    if (req.url === '/read') {
        fs.readFile('message.txt', (erro, data) => {
            console.log(data.toString());

            res.end(` <h1>${data.toString()}</h1> `);
        })
    }

}

module.exports = reqHandler;