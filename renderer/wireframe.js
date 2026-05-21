class WireframeRenderer {

    constructor(canvas) {

        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");

        this.width = canvas.width;
        this.height = canvas.height;

        this.modelMatrix = new Matrix4();

        this.projectionMatrix =
            Matrix4.perspective(
                Math.PI / 3,
                this.width / this.height,
                0.1,
                100
            );
    }

    project(v) {

        // Модельная трансформация
        const transformed =
            this.modelMatrix.multiplyVector(v);

        // Камера — просто отодвигаем объект
        const z = transformed.z + 5;

        if (z <= 0) return null;

        // Простая перспектива
        const scale = 300 / z;

        return {

            x:
                transformed.x * scale +
                this.width / 2,

            y:
                -transformed.y * scale +
                this.height / 2,

            z: z
        };
    }

    drawLine(p1, p2, color = "white") {

        this.ctx.beginPath();

        this.ctx.moveTo(p1.x, p1.y);

        this.ctx.lineTo(p2.x, p2.y);

        this.ctx.strokeStyle = color;

        this.ctx.stroke();
    }

    setRotation(ax, ay, az) {

        const rx = Matrix4.rotationX(ax);

        const ry = Matrix4.rotationY(ay);

        const rz = Matrix4.rotationZ(az);

        this.modelMatrix =
            rz.multiply(
                ry.multiply(rx)
            );
    }
}