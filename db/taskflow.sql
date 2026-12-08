CREATE DATABASE IF NOT EXISTS taskflow
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE taskflow;

CREATE TABLE IF NOT EXISTS tareas_tarea (
  id             BIGINT       NOT NULL AUTO_INCREMENT,
  titulo         VARCHAR(100) NOT NULL,
  descripcion    LONGTEXT     NOT NULL,
  completada     TINYINT(1)   NOT NULL DEFAULT 0,
  fecha_creacion DATE         NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Registros de ejemplo 
INSERT IGNORE INTO tareas_tarea (id, titulo, descripcion, completada, fecha_creacion) VALUES
  (1, 'Configurar entorno', 'Instalar Django y DRF', 1, '2026-06-01'),
  (2, 'Crear modelo Tarea', 'Definir campos y migrar', 1, '2026-06-02'),
  (3, 'Consumir API en Angular', 'Listar tareas en pantalla', 0, '2026-06-03');