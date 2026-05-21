class SolidRenderer extends WireframeRenderer {

    constructor(canvas) {

        super(canvas);

        this.zbuffer =
            new ZBuffer(
                canvas.width,
                canvas.height
            );
    }

    render(cube) {

        // Очистка экрана
        this.ctx.fillStyle = "black";

        this.ctx.fillRect(
            0,
            0,
            this.width,
            this.height
        );

        // Очистка Z-buffer
        this.zbuffer.clear();

        // Проецируем вершины
        const projected =
            cube.vertices.map(v => this.project(v));

        // Рисуем треугольники
        cube.triangulate().forEach(tri => {

            const p1 =
                projected[tri.vertices[0]];

            const p2 =
                projected[tri.vertices[1]];

            const p3 =
                projected[tri.vertices[2]];

            // Если вершина не попала в экран
            if(!p1 || !p2 || !p3) {
                return;
            }

            // Центр треугольника
            const centerZ =
                (p1.z + p2.z + p3.z) / 3;

            // Простейший Z-test
            const centerX =
                (p1.x + p2.x + p3.x) / 3;

            const centerY =
                (p1.y + p2.y + p3.y) / 3;

            if(
                !this.zbuffer.testAndSet(
                    centerX,
                    centerY,
                    centerZ
                )
            ) {
                return;
            }

            // Заливка
            this.ctx.fillStyle = tri.color;

            this.ctx.beginPath();

            this.ctx.moveTo(p1.x, p1.y);

            this.ctx.lineTo(p2.x, p2.y);

            this.ctx.lineTo(p3.x, p3.y);

            this.ctx.closePath();

            this.ctx.fill();

            // Обводка
            this.ctx.strokeStyle = "white";

            this.ctx.lineWidth = 1;

            this.ctx.stroke();
        });

        // Рисуем каркас поверх
        cube.edges.forEach(edge => {

            const p1 = projected[edge[0]];
            const p2 = projected[edge[1]];

            if(!p1 || !p2) return;

            this.drawLine(
                p1,
                p2,
                "white"
            );
        });
    }
}