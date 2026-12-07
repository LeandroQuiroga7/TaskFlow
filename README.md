# TaskFlow

Sistema simple de gestión de tareas compuesto por un backend en Django REST Framework y un frontend en Angular que consume dicha API. 

Examen final regular Módulo Programador Web, TSDWAD - ISPC.

## Tecnologías utilizadas

**Base de datos:** MySQL 8.0

**Backend:** Python, Django 6.0.4, Django REST Framework, django-cors-headers, python-dotenv

**Frontend:** Angular 17 (componentes standalone), TypeScript, RxJS


## Cómo ejecutar el proyecto

**Requisitos:** Python 3.12 o superior, MySQL 8.0, Node.js 20 o superior y Angular CLI 17 (`npm install -g @angular/cli@17`).


### 1. Clonar el repositorio

```powershell
git clone https://github.com/LeandroQuiroga7/TaskFlow.git
cd TaskFlow
```

### 2. Base de datos

Desde la raíz del repositorio:

  ```powershell
  mysql -u root -p -e "source db/taskflow.sql"
  ```
El script `db/taskflow.sql` crea la base `taskflow`, la tabla `tareas_tarea` y 3 registros de ejemplo.

### 3. Backend

```powershell
cd backend
python -m venv venv
.\venv\Scripts\activate  #En Mac/Linux la activación del entorno virtual es source venv/bin/activate
pip install -r requirements.txt
copy .env.example .env  #En Mac/Linux el copiado del .env es cp .env.example .env
```

Abrir el archivo `.env` recién creado y completar la configuración de base de datos.

```
DB_NAME=nombre_base
DB_USER=usuario
DB_PASSWORD=contraseña
DB_HOST=localhost
DB_PORT=3306
```

Luego:

```powershell
python manage.py migrate --fake-initial  #--fake-initial evita recrear la tabla tareas_tarea que ya creó el script SQL.
python manage.py runserver
```

Verificar en el navegador: http://localhost:8000/api/tareas/ debe mostrar las 3 tareas en JSON.

### 4. Frontend

En otra terminal, con el backend corriendo:

```powershell
cd frontend
npm install
npm start
```

Abrir http://localhost:4200. Se ve el listado de tareas y un formulario para registrar nuevas.