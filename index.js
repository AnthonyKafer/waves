const QUARTERS = canvas.height / 10
const MAX_POINT_Y_AXIS = QUARTERS * 9
const SIGMA = 40
const GRADIENT = 0.1

const FAR = { r: 255, g: 0, b: 200 }
const NEAR = { r: 255, g: 0, b: 0 }

/** @type {{x: number, y:number,restY:number}[]} */
const points = Array(Math.floor(canvas.width / 4))
    .fill()
    .map((_, i) => ({
        x: i * 4,
        y: MAX_POINT_Y_AXIS,
        restY: QUARTERS * 8.5,
        color: "black"
    }))

const points_red = Array(Math.floor(canvas.width / 4))
    .fill()
    .map((_, i) => ({
        x: i * 4,
        y: MAX_POINT_Y_AXIS,
        restY: QUARTERS * 9,
        color: "red"
    }))

const points_blue = Array(Math.floor(canvas.width / 4))
    .fill()
    .map((_, i) => ({
        x: i * 4,
        y: MAX_POINT_Y_AXIS,
        restY: QUARTERS * 8,
        color: "blue"
    }))

const points_purple = Array(Math.floor(canvas.width / 4))
    .fill()
    .map((_, i) => ({
        x: i * 4,
        y: MAX_POINT_Y_AXIS,
        restY: QUARTERS * 9.5,
        color: "purple"
    }))

canvas.addEventListener("mousemove", updatePoints)

function Frame() {
    clearCanvas()
    context.beginPath()
    context.lineWidth = 2
    context.moveTo(points[0].x, points[0].y)
    points.forEach(drawPoint)

    context.beginPath()
    points_red.forEach(drawPoint)

    context.beginPath()
    points_blue.forEach(drawPoint)

    context.beginPath()
    points_purple.forEach(drawPoint)

    window.requestAnimationFrame(Frame)
}

window.requestAnimationFrame(Frame)

/** @param point {{x: number, y:number,restY:number}} */
function drawPoint(point) {
    context.lineTo(point.x, point.y)
    context.strokeStyle = point.color
    context.stroke()
}

/** @param ev {MouseEvent} */
function updatePoints(ev) {
    update(points, ev)
    update(points_blue, ev)
    update(points_purple, ev)
    update(points_red, ev)
}

function update(points, ev) {
    points.forEach(point => {
        const d = point.x - ev.clientX
        const influence = Math.exp(-(d * d) / (2 * SIGMA * SIGMA))
        const targetY = point.restY + (ev.clientY - point.restY) * influence
        const nextYAdd = (targetY - point.y) * GRADIENT
        const nextY = point.y += nextYAdd
        if (nextY > point.restY)
            point.y = point.restY
        else
            point.y = nextY

    });

}