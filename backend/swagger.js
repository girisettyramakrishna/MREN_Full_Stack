import swaggerUi from 'swagger-ui-express';
import swaggerJsDoc from 'swagger-jsdoc';


const swaggerOptions = {
    swaggerdefination: {
        openapi: "3.0.0",
        info: {
            title: "MERN Stack API",
            version: "1.0.0",
            description: "API documentation for the MERN STack application",
        }
    },
    apis: ["./routes/.js"]        
}

const swaggerDocs = swaggerJsDoc(swaggerOptions);
export const swaggerSetup = (app) => {
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));
    console.log("Swagger is running on http://Localhost:5000/api-docs");


}


