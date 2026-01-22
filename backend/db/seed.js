const db = require("./database");

db.serialize(() => {

  db.run("INSERT INTO bares (nombre, direccion, ciudad) VALUES (?,?,?)",
    ["Bar La Plaza", "Calle Mayor 12", "Logroño"]
  );

  db.run("INSERT INTO bares (nombre, direccion, ciudad) VALUES (?,?,?)",
    ["El Rincón del Pincho", "Gran Vía 45", "Logroño"]
  );

  db.run("INSERT INTO pinchos (bar_id, nombre, descripcion, precio, imagen) VALUES (?,?,?,?,?)",
    [1, "Tortilla de patatas", "Jugosa con cebolla caramelizada", 2.5, "/img/tortilla.jpg"]
  );

  db.run("INSERT INTO pinchos (bar_id, nombre, descripcion, precio, imagen) VALUES (?,?,?,?,?)",
    [1, "Croqueta casera", "De jamón ibérico", 2, null]
  );

  db.run("INSERT INTO pinchos (bar_id, nombre, descripcion, precio, imagen) VALUES (?,?,?,?,?)",
    [2, "Brocheta de pollo", "Con salsa especial", 3, null]
  );

});

console.log("Base de datos inicial creada");
