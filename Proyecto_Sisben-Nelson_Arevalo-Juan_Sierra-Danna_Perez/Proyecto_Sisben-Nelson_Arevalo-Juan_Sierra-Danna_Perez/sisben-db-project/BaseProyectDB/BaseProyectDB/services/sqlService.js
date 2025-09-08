const mysql = require('mysql2'); // libreria de Mysqql
const config = require('../env/mysqlConfig'); // mysqlConfig.js ->credenciales

class SqlConnection{
    constructor(){ // conexion  
        this.connection = mysql.createConnection(config); // puente -> entres las variables 
        this.isConnected = false;
    }
    
    connectToDb(){
        return new Promise((resolve, reject) => { // ABRIR |
            this.connection.connect((err) => { // Acuerdo -> cumplir | no cumplir 
                if (err) { // NO se conecta
                    return reject(err);
                }
                console.log('Conexión exitosa a MySQL'); // se conecta
                this.isConnected = true;
                resolve();
            });
        }); // hasta aqui va la promesa 
    }
    
    query(sql, args) { // recibir |   SELECT * FROM song WHERE id = ? | TERMINOS DE SEGURIDAD
        return new Promise((resolve, reject) => {
          this.connection.query(sql, args, (err, results) => {
            if (err) {
              return reject(err);
            }
            resolve(results);
          });
        });
    }
    
    closeConnection() { // CERRAR |
        return new Promise((resolve, reject) => {
          this.connection.end((err) => {
            if (err) {
              return reject(err); // No se pudo 
            }
            this.isConnected = false
            resolve();
          });
        });
      }
    
}

module.exports=SqlConnection;