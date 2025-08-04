# Calculadora con Login

Una aplicación web de calculadora con sistema de autenticación desarrollada con HTML, CSS y JavaScript vanilla.

## Características

- **Sistema de Login**: Autenticación simple con credenciales predefinidas
- **Calculadora Funcional**: Operaciones matemáticas básicas (+, -, ×, ÷)
- **Interfaz Responsiva**: Diseño adaptable para dispositivos móviles y escritorio
- **Persistencia de Sesión**: Mantiene la sesión activa usando localStorage
- **Soporte de Teclado**: Permite usar el teclado para ingresar números y operaciones

## Credenciales de Acceso

- **Usuario**: admin
- **Contraseña**: 123456

## Instalación y Uso

1. Clona este repositorio:
   ```bash
   git clone <url-del-repositorio>
   cd calculadora-login
   ```

2. Abre el archivo `index.html` en tu navegador web preferido.

3. Ingresa las credenciales de acceso para usar la calculadora.

## Estructura del Proyecto

```
calculadora-login/
├── index.html          # Página principal con login y calculadora
├── styles.css          # Estilos CSS para la interfaz
├── script.js           # Lógica JavaScript para login y calculadora
└── README.md           # Documentación del proyecto
```

## Funcionalidades

### Sistema de Login
- Validación de credenciales
- Mensajes de error para credenciales incorrectas
- Persistencia de sesión en localStorage
- Botón de cerrar sesión

### Calculadora
- Operaciones básicas: suma, resta, multiplicación, división
- Botones de limpiar (C) y limpiar entrada (CE)
- Botón de borrar último carácter (⌫)
- Soporte para números decimales
- Evaluación segura de expresiones matemáticas
- Manejo de errores en cálculos

### Controles de Teclado
- **Números (0-9)**: Ingresar dígitos
- **Operadores (+, -, *, /)**: Ingresar operaciones
- **Enter**: Calcular resultado
- **Escape**: Limpiar pantalla
- **Backspace**: Borrar último carácter

## Tecnologías Utilizadas

- **HTML5**: Estructura de la aplicación
- **CSS3**: Estilos y diseño responsivo
- **JavaScript ES6**: Lógica de la aplicación
- **LocalStorage**: Persistencia de sesión

## Características de Diseño

- Gradiente de fondo atractivo
- Interfaz moderna con bordes redondeados
- Efectos hover en botones
- Colores diferenciados para tipos de botones
- Diseño responsivo para móviles

## Seguridad

- Validación de entrada para prevenir inyección de código
- Evaluación segura de expresiones matemáticas
- Limpieza de caracteres no permitidos

## Personalización

Para cambiar las credenciales de acceso, modifica el objeto `validCredentials` en el archivo `script.js`:

```javascript
const validCredentials = {
    username: 'tu_usuario',
    password: 'tu_contraseña'
};
```

## Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo LICENSE para más detalles.

## Autor

Desarrollado como proyecto de demostración de una aplicación web con autenticación y funcionalidad de calculadora.

