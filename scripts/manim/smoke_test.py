from manim import *


class SmokeTest(Scene):
    def construct(self):
        formula = MathTex(
            r"K = LGD \left[ N\left( \frac{N^{-1}(PD) - \sqrt{R}\, N^{-1}(0.999)}{\sqrt{1-R}} \right) - PD \right]"
        )
        self.play(Write(formula))
        self.wait(1)
