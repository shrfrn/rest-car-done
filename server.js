import express from 'express'
import cookieParser from 'cookie-parser'

import { carService } from './services/car.service.js'
import { loggerService } from './services/logger.service.js'

const app = express()
app.use(express.static('public'))
app.use(cookieParser())
app.set('query parser', 'extended')

app.get('/api/car/save', (req, res) => {
    const { id: _id, vendor, speed } = req.query
    const car = { _id, vendor, speed: +speed }

    carService.save(car)
        .then(car => res.send(car))
        .catch(err => {
            loggerService.error(err)
            res.status(404).send(err)
        })
})

app.get('/api/car', (req, res) => {
    const filterBy = {
        txt: req.query.txt || '',
        minSpeed: +req.query.minSpeed || 0,
        paginationOn: req.query.paginationOn === 'true',
        pageIdx: +req.query.pageIdx,
    }
	carService.query(filterBy)
        .then(cars => res.send(cars))
})

app.get('/api/car/:id', (req, res) => {
    const carId = req.params.id

    console.log(req.cookies)
    const visitCount = +req.cookies.visitCount || 0
    res.cookie('visitCount', visitCount + 1)

    carService.getById(carId)
        .then(car => res.send(car))
        .catch(err => {
            loggerService.error(err)
            res.status(404).send(err)
        })
})

app.get('/api/car/:id/remove', (req, res) => {
    const carId = req.params.id

    carService.remove(carId)
        .then(() => res.send('OK'))
        .catch(err => {
            loggerService.error(err)
            res.status(404).send(err)
        })
})

app.get('/puki', (req, res) => {
	res.send('Hello Puki')
})

app.get('/mama', (req, res) => {
	res.send('Hello Mama Moo')
})

app.get('/nono', (req, res) => res.redirect('/mama'))

const port = 3030
app.listen(port, () => loggerService.info(`Server listening on port http://127.0.0.1:${port}/`))
