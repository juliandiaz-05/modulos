## Arquitectura MVC

**• ¿Qué componente se encarga de recibir la petición HTTP y dirigirla al controlador?**  
El **Router** es el componente que recibe la petición HTTP entrante. Analiza la URL y el método HTTP (GET, POST, PUT, DELETE) y, según las rutas definidas, dirige la solicitud al **controlador** correspondiente. En Express, se define con métodos como `app.get()`, `app.post()`, o con `express.Router()`.

**• ¿Qué componente se encarga de comunicarse con la base de datos?**  
El **Modelo** es el componente responsable de la interacción con la base de datos. Contiene la lógica para consultar, insertar, actualizar y eliminar datos. Representa la capa de acceso a datos y puede implementarse con un ORM (como Sequelize o Prisma) o consultas SQL directas.

**• ¿Qué componente envía finalmente la respuesta HTTP al cliente?**  
El **Controlador** es el componente que procesa la petición y envía la respuesta HTTP al cliente. Una vez que el controlador ejecuta la lógica de negocio y se comunica con el modelo si es necesario, utiliza el objeto de respuesta (`res`) para enviar el resultado al cliente mediante métodos como `res.send()`, `res.json()`, `res.render()`, etc.
