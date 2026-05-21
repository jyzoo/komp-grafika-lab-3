class AxesRenderer {

    // =========================
    // СЕТКА XZ
    // =========================
    static drawGrid(renderer) {

        const size = 10;

        for(let i = -size; i <= size; i++) {

            // Линии вдоль Z

            const p1 =
                renderer.project(
                    new Vector3(i,0,-size)
                );

            const p2 =
                renderer.project(
                    new Vector3(i,0,size)
                );

            if(p1 && p2) {

                renderer.drawLine(
                    p1,
                    p2,
                    "#333"
                );
            }

            // Линии вдоль X

            const p3 =
                renderer.project(
                    new Vector3(-size,0,i)
                );

            const p4 =
                renderer.project(
                    new Vector3(size,0,i)
                );

            if(p3 && p4) {

                renderer.drawLine(
                    p3,
                    p4,
                    "#333"
                );
            }
        }
    }

    // =========================
    // ОСИ КООРДИНАТ
    // =========================
    static drawAxes(renderer) {

        const origin =
            renderer.project(
                new Vector3(0,0,0)
            );

        const xAxis =
            renderer.project(
                new Vector3(4,0,0)
            );

        const yAxis =
            renderer.project(
                new Vector3(0,4,0)
            );

        const zAxis =
            renderer.project(
                new Vector3(0,0,4)
            );

        // ОСЬ X — красная

        if(origin && xAxis) {

            renderer.drawLine(
                origin,
                xAxis,
                "red"
            );

            renderer.ctx.fillStyle = "red";

            renderer.ctx.font =
                "20px monospace";

            renderer.ctx.fillText(
                "X",
                xAxis.x + 10,
                xAxis.y
            );
        }

        // ОСЬ Y — зелёная

        if(origin && yAxis) {

            renderer.drawLine(
                origin,
                yAxis,
                "lime"
            );

            renderer.ctx.fillStyle = "lime";

            renderer.ctx.fillText(
                "Y",
                yAxis.x + 10,
                yAxis.y
            );
        }

        // ОСЬ Z — синяя

        if(origin && zAxis) {

            renderer.drawLine(
                origin,
                zAxis,
                "blue"
            );

            renderer.ctx.fillStyle = "blue";

            renderer.ctx.fillText(
                "Z",
                zAxis.x + 10,
                zAxis.y
            );
        }
    }
}