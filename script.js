const canvas =
    document.getElementById("canvas");

const renderer =
    new SolidRenderer(canvas);

const cube =
    new Cube();

let angle = 0;

let rotating = false;

function animate() {

    if(rotating) {

        angle += 0.01;

        // ВАРИАНТ 6:
        // вращение только по Y

        renderer.setRotation(
            0,
            angle,
            0
        );
    }

    // РЕНДЕР КУБА

    renderer.render(cube);

    // СЕТКА

    AxesRenderer.drawGrid(renderer);

    // ОСИ

    AxesRenderer.drawAxes(renderer);

    requestAnimationFrame(animate);
}

document
.getElementById("rotateBtn")
.addEventListener("click", () => {

    rotating = !rotating;
});

document
.getElementById("resetBtn")
.addEventListener("click", () => {

    angle = 0;

    renderer.setRotation(
        0,
        0,
        0
    );
});

document
.getElementById("projectionSelect")
.addEventListener("change", (e) => {

    // ПЕРСПЕКТИВА

    if(e.target.value === "perspective") {

        renderer.project = function(v) {

            const transformed =
                this.modelMatrix.multiplyVector(v);

            const z =
                transformed.z + 8;

            if(z <= 0) {

                return null;
            }

            const scale =
                300 / z;

            return {

                x:
                    transformed.x * scale +
                    this.width / 2,

                y:
                    -transformed.y * scale +
                    this.height / 2,

                z:z
            };
        };

    }

    // ОРТОГРАФИЯ

    else {

        renderer.project = function(v) {

            const transformed =
                this.modelMatrix.multiplyVector(v);

            return {

                x:
                    transformed.x * 100 +
                    this.width / 2,

                y:
                    -transformed.y * 100 +
                    this.height / 2,

                z:
                    transformed.z
            };
        };
    }
});

// ЗАПУСК

animate();