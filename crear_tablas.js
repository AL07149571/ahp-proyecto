const fs = require('fs');
const path = require('path');
const { pool } = require('./db');

async function crearTablas() {
    try {
        console.log("Conectando a Aiven...");
        const sqlFilePath = path.join(__dirname, 'dummy.sql');
        const sqlFileContent = fs.readFileSync(sqlFilePath, 'utf8');

        // Separar las consultas (queries) por punto y coma
        const queries = sqlFileContent.split(';').filter(query => query.trim() !== '');

        console.log(`Encontradas ${queries.length} instrucciones SQL. Empezando inyección...`);

        for (let query of queries) {
            await pool.query(query);
        }

        console.log("✅ ¡ÉXITO! Todas las tablas se crearon en Aiven.");
        process.exit(0);
    } catch (error) {
        console.error("❌ Hubo un error al crear las tablas:", error);
        process.exit(1);
    }
}

crearTablas();