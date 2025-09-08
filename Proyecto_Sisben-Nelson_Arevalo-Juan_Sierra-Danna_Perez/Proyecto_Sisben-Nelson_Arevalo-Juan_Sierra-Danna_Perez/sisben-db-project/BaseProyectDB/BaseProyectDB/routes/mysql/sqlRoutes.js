const express = require("express");
const SqlService = require("../../services/sqlService");

const router = express.Router();

/*
// ========== Post entry to table ========== insertar steam.com/sql/postgame
router.post('/post-', async (req, res) => { // req: diccionario 
  const { param1, param2, paramN } = req.body;
  if (!param1 || !param2 || !paramN) {
    return res.status(400).send("Missing fields.");
  }

  const db = new SqlService(); // SERVICIO |
  const tableName = "test_table" 
  try { // trate de hacer 
    await db.connectToDb();
    await db.query(
      `INSERT INTO ${tableName} (param1, param2, paramN) VALUES (?, ?, ?)`,
      [param1, param2, paramN]
    );
    res.status(200).send("Entry created");
  } catch (err) { // haga esto 
    console.error("SQL error:", err);
    res.status(500).send("Error creating entry.");
  } finally { // haga esto
    await db.closeConnection();
  }
});
*/

router.post('/post-', async (req, res) => { // req: diccionario 
  const { param1, param2, paramN } = req.body;
  if (!param1 || !param2 || !paramN) {
    return res.status(400).send("Missing fields.");
  }

  const db = new SqlService(); // SERVICIO |
  const tableName = "test_table" 
  try { // trate de hacer 
    await db.connectToDb();
    await db.query(
      `INSERT INTO beneficiaries (id_homes, address, social_stratum, municipality) VALUES (?, ?, ?, ?)`,
      [param1, param2, paramN]
    );
    res.status(200).send("Entry created");
  } catch (err) { // haga esto 
    console.error("SQL error:", err);
    res.status(500).send("Error creating entry.");
  } finally { // haga esto
    await db.closeConnection();
  }
});

//           |endpoint|
// ========== Get all entries of a table ========== nombre del boton https://github.com/memin2522/BaseProyectDB 
/*
router.get('/get-all-games', async (req, res) => {  // get-all-games ->servidor o base de datos |get => traer, post => peticion| (se comunica con la base de datos)
  const db = new SqlService();
    try {
    await db.connectToDb();
    const data = await db.query(`SELECT * FROM game`);
    res.status(200).json(data); // Mostrar
  } catch (err) {
    console.error("SQL error:", err);
    res.status(500).send("Error fetching data.");
  } finally { // Desconectese 
    await db.closeConnection();
  }
});
*/


/////////////////////////////  sisben => base de datos 
router.get('/get-all-beneficiaries', async (req, res) => {  // get-all-games ->servidor o base de datos |get => traer, post => peticion| (se comunica con la base de datos)
  const db = new SqlService();
    try {
    await db.connectToDb();
    const data = await db.query(`SELECT * FROM beneficiaries`);
    res.status(200).json(data); // Mostrar
  } catch (err) {
    console.error("SQL error:", err);
    res.status(500).send("Error fetching data.");
  } finally { // Desconectese 
    await db.closeConnection();
  }
});

// ========== Get one entry of a table ==========
/*
router.get('/get-one/:id', async (req, res) => { //variable
   const db = new SqlService();
   const tableName = "test_table"
   try {
     await db.connectToDb();
     const result = await db.query(
       `SELECT * FROM ${tableName} WHERE id = ?`,
       [req.params.id]
     );
     await db.closeConnection();

     if (result.length === 0) {
       res.status(404).send("Entry not found.");
     } else {
       res.status(200).json(result[0]);
     }
   } catch (err) {
     console.error("SQL error:", err);
     res.status(500).send("Error retrieving info.");
   }
// });

//req / request => peticion 
*/

/////////////////////                                  /:name
router.get('/get-one-beneficiaries/:id_beneficiaries', async (req, res) => { //poner nombre definir la queries
  const db = new SqlService();
  try {
    await db.connectToDb();
    const result = await db.query(
      `SELECT * FROM beneficiaries WHERE id = ?`, // AND name = ?
      [req.params.id_beneficiaries] // req.params.name, req.params.price] | req. párametro 
    );
    await db.closeConnection();

    if (result.length === 0) {
      res.status(404).send("Entry not found.");
    } else {
      res.status(200).json(result[0]);
    }
  } catch (err) {
    console.error("SQL error:", err);
    res.status(500).send("Error retrieving info.");
  }
});
////////////////////////////////////////////
router.get('/get-one-home/:id_home/:id_address', async (req, res) => { 
  const db = new SqlService();
  try {
    await db.connectToDb();
    const result = await db.query(
      `SELECT * FROM home WHERE id = ? AND address = ?`, 
      [req.params.id_home,req.params.id_address] 
    );
    await db.closeConnection();

    if (result.length === 0) {
      res.status(404).send("Entry not found.");
    } else {
      res.status(200).json(result[0]);
    }
  } catch (err) {
    console.error("SQL error:", err);
    res.status(500).send("Error retrieving info.");
  }
}); 
/////////////////// beneficiarioo 


////////////////////////
/////selccionar todo  ///
////////////////////////

router.get('/get-all-beneficiaries', async (req, res) => {  // get-all-games ->servidor o base de datos |get => traer, post => peticion| (se comunica con la base de datos)
  const db = new SqlService();
    try {
    await db.connectToDb();
    const data = await db.query(SELECT * FROM beneficiaries);
    res.status(200).json(data); // Mostrar
  } catch (err) {
    console.error("SQL error:", err);
    res.status(500).send("Error fetching data.");
  } finally { // Desconectese 
    await db.closeConnection();
  }
});

////////////////////////
/////beneficiari dos ///
////////////////////////

router.get('/get-one-beneficiaries/:id_beneficiaries/:id_admission_date', async (req, res) => { 
  const db = new SqlService();
  try {
    await db.connectToDb();
    const result = await db.query(
      SELECT * FROM beneficiaries WHERE id = ? AND admission_date = ?, 
      [req.params.id_beneficiaries,req.params.id_admission_date] 
    );
    await db.closeConnection();

    if (result.length === 0) {
      res.status(404).send("Entry not found.");
    } else {
      res.status(200).json(result[0]);
    }
  } catch (err) {
    console.error("SQL error:", err);
    res.status(500).send("Error retrieving info.");
  }
});
module.exports = router;

/////////////////////////
////beneficiari tres ////
/////////////////////////


  router.post('/post-beneficiary', async (req, res) => {  
  const { id_benediciaries, admission_date, person_id_person } = req.body;

  // Validación
  if (!id_benediciaries ||!admission_date || !person_id_person) {
    return res.status(400).send("Missing fields.");
  }
  const db = new SqlService(); // SERVICIO |
  const tableName = "test_table" 
  try { // trate de hacer 
    await db.connectToDb();
    await db.query(
      INSERT INTO beneficiaries (id_benediciaries, admission_date, person_id_person ) VALUES (?, ?, ?),
      [id_benediciaries, admission_date, person_id_person]
    );
    res.status(200).send("Entry created");
  } catch (err) { // haga esto 
    console.error("SQL error:", err);
    res.status(500).send("Error creating entry.");
  } finally { // haga esto
    await db.closeConnection();
  }
});




//////////////////homee


/////////////////////
///// home all  /////
/////////////////////

router.get('/get-all-homes', async (req, res) => {  // get-all-games ->servidor o base de datos |get => traer, post => peticion| (se comunica con la base de datos)
  const db = new SqlService();
    try {
    await db.connectToDb();
    const data = await db.query(SELECT * FROM home);
    res.status(200).json(data); // Mostrar
  } catch (err) {
    console.error("SQL error:", err);
    res.status(500).send("Error fetching data.");
  } finally { // Desconectese 
    await db.closeConnection();
  }
});

/////////////////////
///// home Dos  /////
/////////////////////

router.get('/get-one-home/:id_home/:id_address', async (req, res) => { 
  const db = new SqlService();
  try {
    await db.connectToDb();
    const result = await db.query(
      SELECT * FROM home WHERE id = ? AND address = ?, 
      [req.params.id_home,req.params.id_address] 
    );
    await db.closeConnection();

    if (result.length === 0) {
      res.status(404).send("Entry not found.");
    } else {
      res.status(200).json(result[0]);
    }
  } catch (err) {
    console.error("SQL error:", err);
    res.status(500).send("Error retrieving info.");
  }
});
module.exports = router;

/////////////////////
///// home tres  /////
/////////////////////


router.post('/post-home', async (req, res) => { // req: diccionario 
  const { id_homes, address, social_stratum, municipality} = req.body;

  // Validación
  if (! id_homes || !address || !social_stratum || !municipality) {
    return res.status(400).send("Missing fields.");
  }

  const db = new SqlService(); // SERVICIO |
  const tableName = "test_table" 
  try { // trate de hacer 
    await db.connectToDb();
    await db.query(
      INSERT INTO home (id_homes, address, social_stratum, municipality) VALUES (?, ?, ?, ?),
      [id_homes, address, social_stratum, municipality]
    );
    res.status(200).send("Entry created");
  } catch (err) { // haga esto 
    console.error("SQL error:", err);
    res.status(500).send("Error creating entry.");
  } finally { // haga esto
    await db.closeConnection();
  }
});

//////////////// Person //////////

///////////////////
/// person all  ///
///////////////////

router.get('/get-all-person', async (req, res) => {  
  const db = new SqlService();
    try {
    await db.connectToDb();
    const data = await db.query(SELECT * FROM person);
    res.status(200).json(data); // Mostrar
  } catch (err) {
    console.error("SQL error:", err);
    res.status(500).send("Error fetching data.");
  } finally { // Desconectese 
    await db.closeConnection();
  }
});

/////////////////////
//// person Dos  ////
/////////////////////

router.get('/get-one-person/:id_card/:id_name/:id_edad/:id_sex', async (req, res) => { 
  const db = new SqlService();
  try {
    await db.connectToDb();
    const result = await db.query(
      SELECT * FROM person WHERE id = ? AND name = ? AND edad = ? AND sex = ?, 
      [req.params.id_card,req.params.id_name,req.params.id_edad,req.params.id_sex] 
    );
    await db.closeConnection();

    if (result.length === 0) {
      res.status(404).send("Entry not found.");
    } else {
      res.status(200).json(result[0]);
    }
  } catch (err) {
    console.error("SQL error:", err);
    res.status(500).send("Error retrieving info.");
  }
});

/////////////////////
//// person tres  ////
/////////////////////

router.post('/post-person', async (req, res) => { // req: diccionario 
  const { id_card, name, edad, sex} = req.body;

  // Validación
  if (! id_card || !name || !edad || !sex) {
    return res.status(400).send("Missing fields.");
  }

  const db = new SqlService(); // SERVICIO |
  const tableName = "test_table" 
  try { // trate de hacer 
    await db.connectToDb();
    await db.query(
      INSERT INTO person (id_card, name, edad, sex) VALUES (?, ?, ?, ?),
      [id_card , name, edad, sex]
    );
    res.status(200).send("Entry created");
  } catch (err) { // haga esto 
    console.error("SQL error:", err);
    res.status(500).send("Error creating entry.");
  } finally { // haga esto
    await db.closeConnection();
  }
});

////// Programs

/////////////////////
/// programs all  ///
////////////////////

router.get('/get-all-programs', async (req, res) => {  
  const db = new SqlService();
    try {
    await db.connectToDb();
    const data = await db.query(SELECT * FROM progrms);
    res.status(200).json(data); // Mostrar
  } catch (err) {
    console.error("SQL error:", err);
    res.status(500).send("Error fetching data.");
  } finally { // Desconectese 
    await db.closeConnection();
  }
});

/////////////////////
//// programs Dos  ////
/////////////////////

router.get('/get-one-programs/:id_programs/:id_program_date/:id_description', async (req, res) => { 
  const db = new SqlService();
  try {
    await db.connectToDb();
    const result = await db.query(
      `SELECT * FROM programs WHERE id = ? AND program_date = ? AND description = ? `, 
      [req.params.id_programs,req.params.id_program_date,req.params.id_description] 
    );
    await db.closeConnection();

    if (result.length === 0) {
      res.status(404).send("Entry not found.");
    } else {
      res.status(200).json(result[0]);
    }
  } catch (err) {
    console.error("SQL error:", err);
    res.status(500).send("Error retrieving info.");
  }
});


/////////////////////
//// program tres  ////
/////////////////////

router.post('/post-program', async (req, res) => { // req: diccionario 
  const { id_programs, program_date, description} = req.body;

  // Validación
  if (! id_programs || !program_date || !description) {
    return res.status(400).send("Missing fields.");
  }

  const db = new SqlService(); // SERVICIO |
  const tableName = "test_table" 
  try { // trate de hacer 
    await db.connectToDb();
    await db.query(
      INSERT INTO programs (id_programs, program_date, description) VALUES (?, ?, ?),
      [id_programs , program_date, description]
    );
    res.status(200).send("Entry created");
  } catch (err) { // haga esto 
    console.error("SQL error:", err);
    res.status(500).send("Error creating entry.");
  } finally { // haga esto
    await db.closeConnection();
  }
});



module.exports = router;