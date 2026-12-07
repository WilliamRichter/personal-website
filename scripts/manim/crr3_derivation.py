"""
CRR3 / Basel IRB risk-weight formula: an animated derivation.

Pedagogical sequence (see project chat for the full spec):
  0. Start with the raw regulatory formula (PD, LGD, R, N).
  1. Clean up notation: PD->p, LGD->lambda, R->rho, N->Phi.
  2. Introduce normal quantiles z_p, z_0.999.
  3. Expose the common denominator sqrt(1-rho).
  4. Combine the two fractions.
  Side derivation: Vasicek one-factor model -> stressed PD.
  5. Collapse Phi(...) into p_stress.
  6. Final payoff: K = lambda * (p_stress - p).

Render:
  .venv/bin/manim -ql crr3_derivation.py CRR3Derivation      # quick draft
  .venv/bin/manim -qh crr3_derivation.py CRR3Derivation      # final render
"""

from manim import *

# Consistent color coding for each economic quantity, used throughout.
COLOR_P = BLUE_C
COLOR_LAMBDA = GOLD
COLOR_RHO = GREEN_C
COLOR_PHI = WHITE
COLOR_Z = PURPLE_B
COLOR_PSTRESS = RED_C
COLOR_K = YELLOW


def fit(mobject, max_width=12.5):
    if mobject.width > max_width:
        mobject.scale_to_fit_width(max_width)
    return mobject


class CRR3Derivation(Scene):
    def construct(self):
        self.show_title()
        step0 = self.show_raw_formula()
        step1 = self.step_1_clean_notation(step0)
        step2 = self.step_2_quantiles(step1)
        step3 = self.step_3_common_denominator(step2)
        step4 = self.step_4_combine_fractions(step3)
        pstress_def = self.side_derivation_vasicek(step4)
        self.collapse_and_conclude(step4, pstress_def)

    # ------------------------------------------------------------------
    def show_title(self):
        title = Text("The CRR3 / Basel IRB Risk-Weight Formula", font_size=40)
        subtitle = Text(
            "From regulatory notation to an economic story", font_size=26, color=GREY_B
        )
        subtitle.next_to(title, DOWN, buff=0.4)
        self.play(FadeIn(title, shift=UP * 0.3))
        self.play(FadeIn(subtitle, shift=UP * 0.2))
        self.wait(1)
        self.play(FadeOut(title), FadeOut(subtitle))

    # ------------------------------------------------------------------
    def show_raw_formula(self):
        formula = MathTex(
            "K", "=", "LGD", r"\Bigg[", "N", r"\bigg(",
            r"\sqrt{\dfrac{1}{1-R}}", "N", "^{-1}", "(", "PD", ")",
            "+",
            r"\sqrt{\dfrac{R}{1-R}}", "N", "^{-1}", "(", "0.999", ")",
            r"\bigg)", "-", "PD", r"\Bigg]",
            font_size=44,
        )
        fit(formula)
        label = Text("Regulatory notation", font_size=24, color=GREY_B)
        label.next_to(formula, UP, buff=0.6)

        self.play(FadeIn(label))
        self.play(Write(formula))
        self.wait(1.5)
        self.play(FadeOut(label))
        return formula

    # ------------------------------------------------------------------
    def step_1_clean_notation(self, step0):
        caption = Text("Step 1 \u2014 clean up the notation", font_size=28)
        caption.to_edge(UP)
        self.play(FadeIn(caption, shift=UP * 0.2))

        step1 = MathTex(
            "K", "=", r"\lambda", r"\Bigg[", r"\Phi", r"\bigg(",
            r"\sqrt{\dfrac{1}{1-\rho}}", r"\Phi", "^{-1}", "(", "p", ")",
            "+",
            r"\sqrt{\dfrac{\rho}{1-\rho}}", r"\Phi", "^{-1}", "(", "0.999", ")",
            r"\bigg)", "-", "p", r"\Bigg]",
            font_size=44,
        )
        fit(step1)

        self.play(
            TransformMatchingTex(
                step0,
                step1,
                key_map={"LGD": r"\lambda", "R": r"\rho", "PD": "p"},
                transform_mismatches=True,
                path_arc=90 * DEGREES,
            ),
            run_time=2.5,
        )

        # Color-highlight the renamed quantities so the substitution reads clearly.
        step1.set_color_by_tex(r"\lambda", COLOR_LAMBDA)
        step1.set_color_by_tex(r"\rho", COLOR_RHO)
        step1.set_color_by_tex("p", COLOR_P)
        step1.set_color_by_tex(r"\Phi", COLOR_PHI)
        self.wait(1.5)
        self.play(FadeOut(caption))
        return step1

    # ------------------------------------------------------------------
    def step_2_quantiles(self, step1):
        caption = Text("Step 2 \u2014 introduce normal quantiles", font_size=28)
        caption.to_edge(UP)

        defs = MathTex(
            r"z_p := \Phi^{-1}(p), \qquad z_{0.999} := \Phi^{-1}(0.999)",
            font_size=36,
        )
        defs.next_to(step1, DOWN, buff=0.9)
        defs.set_color_by_tex("z_p", COLOR_Z)
        defs.set_color_by_tex("z_{0.999}", COLOR_Z)

        self.play(FadeIn(caption, shift=UP * 0.2))
        self.play(Write(defs))
        self.wait(1)

        step2 = MathTex(
            "K", "=", r"\lambda", r"\Bigg[", r"\Phi", r"\bigg(",
            r"\sqrt{\dfrac{1}{1-\rho}}", "z_p",
            "+",
            r"\sqrt{\dfrac{\rho}{1-\rho}}", "z_{0.999}",
            r"\bigg)", "-", "p", r"\Bigg]",
            font_size=44,
        )
        fit(step2)
        step2.set_color_by_tex(r"\lambda", COLOR_LAMBDA)
        step2.set_color_by_tex(r"\rho", COLOR_RHO)
        step2.set_color_by_tex("p", COLOR_P)
        step2.set_color_by_tex(r"\Phi", COLOR_PHI)
        step2.set_color_by_tex("z_p", COLOR_Z)
        step2.set_color_by_tex("z_{0.999}", COLOR_Z)

        self.play(
            TransformMatchingTex(
                step1,
                step2,
                key_map={
                    r"\Phi^{-1}(p)": "z_p",
                    r"\Phi^{-1}(0.999)": "z_{0.999}",
                },
                transform_mismatches=True,
            ),
            run_time=2.5,
        )
        self.wait(1)
        self.play(FadeOut(defs), FadeOut(caption))
        return step2

    # ------------------------------------------------------------------
    def step_3_common_denominator(self, step2):
        caption = Text("Step 3 \u2014 expose the common denominator", font_size=28)
        caption.to_edge(UP)

        identity = MathTex(
            r"\sqrt{\dfrac{\rho}{1-\rho}} = \dfrac{\sqrt{\rho}}{\sqrt{1-\rho}}",
            font_size=36,
        )
        identity.next_to(step2, DOWN, buff=0.9)

        self.play(FadeIn(caption, shift=UP * 0.2))
        self.play(Write(identity))
        self.wait(1.2)

        step3 = MathTex(
            "K", "=", r"\lambda", r"\Bigg[", r"\Phi", r"\bigg(",
            r"\dfrac{z_p}{\sqrt{1-\rho}}",
            "+",
            r"\dfrac{\sqrt{\rho}\,z_{0.999}}{\sqrt{1-\rho}}",
            r"\bigg)", "-", "p", r"\Bigg]",
            font_size=44,
        )
        fit(step3)
        step3.set_color_by_tex(r"\lambda", COLOR_LAMBDA)
        step3.set_color_by_tex("p", COLOR_P)
        step3.set_color_by_tex(r"\Phi", COLOR_PHI)
        step3.set_color_by_tex("z_p", COLOR_Z)
        step3.set_color_by_tex("z_{0.999}", COLOR_Z)
        step3.set_color_by_tex(r"\rho", COLOR_RHO)

        self.play(
            TransformMatchingTex(step2, step3, transform_mismatches=True),
            run_time=2.5,
        )
        self.wait(1)
        self.play(FadeOut(identity), FadeOut(caption))
        return step3

    # ------------------------------------------------------------------
    def step_4_combine_fractions(self, step3):
        caption = Text("Step 4 \u2014 combine over the shared denominator", font_size=28)
        caption.to_edge(UP)
        self.play(FadeIn(caption, shift=UP * 0.2))

        step4 = MathTex(
            "K", "=", r"\lambda", r"\Bigg[", r"\Phi", r"\bigg(",
            r"\dfrac{z_p + \sqrt{\rho}\,z_{0.999}}{\sqrt{1-\rho}}",
            r"\bigg)", "-", "p", r"\Bigg]",
            font_size=44,
        )
        fit(step4)
        step4.set_color_by_tex(r"\lambda", COLOR_LAMBDA)
        step4.set_color_by_tex("p", COLOR_P)
        step4.set_color_by_tex(r"\Phi", COLOR_PHI)
        step4.set_color_by_tex("z_p", COLOR_Z)
        step4.set_color_by_tex("z_{0.999}", COLOR_Z)
        step4.set_color_by_tex(r"\rho", COLOR_RHO)

        # The two numerators physically slide together onto one denominator.
        self.play(
            TransformMatchingTex(step3, step4, transform_mismatches=True),
            run_time=2.5,
        )
        self.wait(1.5)
        self.play(FadeOut(caption))
        return step4

    # ------------------------------------------------------------------
    def side_derivation_vasicek(self, step4):
        # Pause the main derivation: shrink it to a subdued strip at the top.
        self.play(
            step4.animate.scale(0.55).to_edge(UP, buff=0.4).set_opacity(0.35),
            run_time=1.2,
        )

        heading = Text("Why is this a stressed PD?", font_size=30)
        heading.next_to(step4, DOWN, buff=0.55)
        subheading = Text(
            "A short branch into the Vasicek one-factor model", font_size=22, color=GREY_B
        )
        subheading.next_to(heading, DOWN, buff=0.25)
        self.play(FadeIn(heading, shift=UP * 0.2), FadeIn(subheading))
        self.wait(0.8)
        self.play(FadeOut(subheading))

        lines = VGroup(
            MathTex(
                "X", "=", r"\sqrt{\rho}\,Y", "+", r"\sqrt{1-\rho}\,\varepsilon,"
                r"\qquad Y, \varepsilon \sim N(0,1)",
                font_size=34,
            ),
            MathTex(r"\text{Default occurs when } X < z_p", font_size=34),
            MathTex(r"\text{Condition on the systematic state } Y = y:", font_size=30),
            MathTex(r"\sqrt{\rho}\,y + \sqrt{1-\rho}\,\varepsilon < z_p", font_size=34),
            MathTex(r"\varepsilon < \dfrac{z_p - \sqrt{\rho}\,y}{\sqrt{1-\rho}}", font_size=34),
            MathTex(
                r"P(D \mid Y=y) = \Phi\!\left(\dfrac{z_p - \sqrt{\rho}\,y}{\sqrt{1-\rho}}\right)",
                font_size=36,
            ),
        )
        lines.arrange(DOWN, buff=0.38, aligned_edge=LEFT)
        fit(lines, max_width=10.5)
        lines.next_to(heading, DOWN, buff=0.6)

        for line in lines:
            self.play(FadeIn(line, shift=UP * 0.15), run_time=0.8)
            self.wait(0.3)
        self.wait(1)

        self.play(lines.animate.set_opacity(0.3))

        stress_def = MathTex(
            r"y_{\text{stress}} := \Phi^{-1}(0.001) = -z_{0.999}",
            font_size=36,
        )
        stress_def.set_color_by_tex("y_{\\text{stress}}", COLOR_PSTRESS)
        stress_def.next_to(lines, DOWN, buff=0.5)
        self.play(Write(stress_def))
        self.wait(1)

        pstress_eq = MathTex(
            r"P(D \mid Y = y_{\text{stress}}) = \Phi\!\left(\dfrac{z_p + \sqrt{\rho}\,z_{0.999}}{\sqrt{1-\rho}}\right)",
            font_size=36,
        )
        pstress_eq.next_to(stress_def, DOWN, buff=0.5)
        self.play(Write(pstress_eq))
        self.wait(1)

        pstress_label = MathTex(
            r"p_{\text{stress}} := \Phi\!\left(\dfrac{z_p + \sqrt{\rho}\,z_{0.999}}{\sqrt{1-\rho}}\right)",
            font_size=38,
        )
        pstress_label.set_color_by_tex("p_{\\text{stress}}", COLOR_PSTRESS)
        pstress_label.move_to(pstress_eq)
        self.play(ReplacementTransform(pstress_eq, pstress_label))
        self.wait(1)

        moral = Text(
            "The expression inside \u03a6 is a standardized, stressed default\n"
            "threshold \u2014 \u03a6 converts that threshold into a probability.",
            font_size=24,
            color=GREY_B,
            line_spacing=1.2,
        ).next_to(pstress_label, DOWN, buff=0.5)
        self.play(FadeIn(moral, shift=UP * 0.15))
        self.wait(1.8)

        self.play(
            FadeOut(heading),
            FadeOut(lines),
            FadeOut(stress_def),
            FadeOut(moral),
        )
        # Keep pstress_label around; it travels back into the main formula next.
        return pstress_label

    # ------------------------------------------------------------------
    def collapse_and_conclude(self, step4, pstress_label):
        # Restore the main derivation to full size and focus.
        self.play(
            step4.animate.scale(1 / 0.55).move_to(ORIGIN).set_opacity(1),
            pstress_label.animate.scale(1 / 0.55).next_to(step4, DOWN, buff=1.0),
            run_time=1.3,
        )
        self.wait(1)

        # Isolate the Phi(...) sub-expression inside the main formula and collapse
        # it down into p_stress.
        phi_expr = MathTex(
            r"\Phi\!\left(\dfrac{z_p + \sqrt{\rho}\,z_{0.999}}{\sqrt{1-\rho}}\right)",
            font_size=44,
        ).move_to(step4.get_center())

        self.play(FadeOut(step4), FadeIn(phi_expr))
        self.wait(0.5)

        pstress_symbol = MathTex(r"p_{\text{stress}}", font_size=44, color=COLOR_PSTRESS)
        pstress_symbol.move_to(phi_expr.get_center())

        self.play(
            ReplacementTransform(phi_expr, pstress_symbol),
            ReplacementTransform(pstress_label, pstress_symbol.copy()),
            run_time=1.5,
        )
        self.wait(0.5)

        final = MathTex(
            "K", "=", r"\lambda", r"\big(", "p_{\\text{stress}}", "-", "p", r"\big)",
            font_size=56,
        )
        final.set_color_by_tex("K", COLOR_K)
        final.set_color_by_tex(r"\lambda", COLOR_LAMBDA)
        final.set_color_by_tex("p_{\\text{stress}}", COLOR_PSTRESS)
        final.set_color_by_tex("p", COLOR_P)
        final.move_to(ORIGIN)

        self.play(
            FadeOut(pstress_symbol),
            Write(final),
            run_time=1.5,
        )
        self.wait(1)

        self.play(final.animate.to_edge(UP, buff=1.2))

        interpretation = Text(
            "capital requirement = loss severity \u00d7 increase in default\n"
            "probability under stress",
            font_size=30,
            line_spacing=1.3,
        ).next_to(final, DOWN, buff=0.8)

        self.play(FadeIn(interpretation, shift=UP * 0.2))
        self.wait(2.5)
