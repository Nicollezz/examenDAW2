const express = require('express');
const cors = require('cors');
const Producto = require('./modelos/Producto')
const sequelize = require('./conexion/db');

const app = express();

app.use(cors());
app.use(express.json());


// la ruta
// metodo (GET, post, put, delelt,e patch)
// entrada - salida request, reponse
// codigo respuesta


app.get('/promedio-por-categoria', async (req, resp) => {
    try {
        const result = await Producto.findAll({
            attributes: [
                'categoryCode',
                [sequelize.fn('AVG', sequelize.col('value')), 'valor_promedio']
            ],
            group: ['categoryCode']
        })

        if (result.length > 0) {
            resp.status(200).json(result)
        }
        else {
            resp.status(400).json({ 'mensaje': 'No hay data' })
        }
    } catch (error) {
        resp.status(500).json({ 'mensaje': 'Ocurrio un error' + error })
    }
});

app.get('/cantidad-por-marca', async (req, resp) => {
    try {
        const result = await Producto.findAll({
            attributes: [
                'brandCode',
                [sequelize.fn('COUNT', sequelize.col('*')), 'cantidad_productos']
            ],
            group: ['brandCode']
        })

        if (result.length > 0) {
            resp.status(200).json(result)
        }
        else {
            resp.status(400).json({ 'mensaje': 'No hay data' })
        }
    } catch (error) {
        resp.status(500).json({ 'mensaje': 'Ocurrio un error' + error })
    }
});

app.listen(5000, () => {
    console.log('ejecutando backend')
})
