function obtenerDatosEdificio() {
    try {
      // 1. Conectar con la hoja activa o por su nombre exacto
      var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
      var sheet = spreadsheet.getSheetByName("BD edificio") || spreadsheet.getSheets()[0];
      var data = sheet.getDataRange().getValues();
      
      var objetoEdificio = {};
      
      // 2. Recorrer desde la fila index 1 (fila 2 del Sheet) para ignorar los encabezados
      for (var i = 1; i < data.length; i++) {
        var fila = data[i];
        
        // Forzar que el ID del departamento sea un texto limpio (ej: "1001")
        var idDepto = fila[1] ? String(fila[1]).trim() : ""; 
        
        if (idDepto !== "") {
          objetoEdificio[idDepto] = {
            inquilino: fila[2] ? String(fila[2]).trim() : "Sin Nombre",
            fono: fila[4] ? String(fila[4]).trim() : "",
            alquiler: Number(fila[5]) || 0,
            mantenimiento: Number(fila[6]) || 0,
            limpieza: Number(fila[7]) || 0,
            seguridad: Number(fila[8]) || 0,
            agua: Number(fila[9]) || 0,
            electricidad: Number(fila[10]) || 0,
            totalMora: Number(fila[11]) || 0,
            // Columna N (Índice 13): Estado de la cuenta ("Con deuda" o "Al día")
            estadoSheet: fila[13] ? String(fila[13]).trim() : "Al día"
          };
        }
      }
      
      // Devolver el objeto estructurado al frontend
      return objetoEdificio;
      
    } catch (error) {
      throw new Error("Fallo en el servidor de Apps Script: " + error.message);
    }
  }