export const guides = {
  "build-a-tailwind-gradient": {
    title: "Build a gradient for Tailwind CSS v4",
    description: "Use the visual generator to compare color stops, direction and interpolation, then inspect the result in your own page.",
    canonicalPath: "/guides/build-a-tailwind-gradient/",
    body: `<h2>Choose the role of the gradient</h2>
<p>Decide whether it is a decorative background or a surface behind content. Start with two colors and a simple linear direction. Add extra color stops only when they improve the transition rather than making the output harder to maintain.</p>
<h2>Compare both outputs</h2>
<p>The generator provides a CSS gradient and Tailwind CSS v4 output. Copy the format that matches your project. Confirm that the project actually uses Tailwind v4 before pasting version-specific utilities; a valid utility for one version may not be available in another.</p>
<h2>Review with the real content</h2>
<p>Place the headline and action over the gradient and check the least contrasting area. Try different viewport proportions because the colors behind the text can move as the element changes size. Keep a solid-color fallback where appropriate.</p>`,
  },
  "gradient-hero-example": {
    title: "Create a gradient hero with readable text",
    description: "Use a simple two-color surface as a starting point, then check the content across the whole background.",
    canonicalPath: "/guides/gradient-hero-example/",
    body: `<h2>Keep the first version simple</h2>
<p>Choose a dark blue-to-purple gradient and light text for the initial composition. Use enough padding to separate the copy from decorative edges. The example below demonstrates the layout and ordinary CSS fallback; adjust its colors to your brand.</p>
<h2>Check every text position</h2>
<p>Do not measure contrast only at one corner. A gradient can put the same text over different colors at different widths. If the background becomes too bright behind copy, move the transition, darken the surface or place the text on a more uniform panel.</p>
<h2>Test the exported classes</h2>
<p>Paste the Tailwind v4 output into your application and inspect the built page. A preview is not proof that every class is included by the project’s build. Check hover and focus states for any controls placed on the surface.</p>
<h2>Example to adapt</h2>
<pre><code>&lt;section style="background:linear-gradient(135deg,#172554,#581c87);color:white;padding:3rem 1.5rem"&gt;
  &lt;h1&gt;Build something useful&lt;/h1&gt;
  &lt;p&gt;A short description that stays readable across the surface.&lt;/p&gt;
&lt;/section&gt;</code></pre>`,
  },
  "gradient-output-troubleshooting": {
    title: "Troubleshoot gradient direction and color output",
    description: "Check version, interpolation and container size when the copied gradient differs from the preview.",
    canonicalPath: "/guides/gradient-output-troubleshooting/",
    body: `<h2>The Tailwind class has no effect</h2>
<p>Confirm the installed Tailwind version and build configuration. Try the CSS gradient output on the same element to distinguish a utility-generation problem from a layout problem. Ensure the element has visible dimensions.</p>
<h2>The transition looks different</h2>
<p>Compare the selected interpolation mode, color stop positions and direction. Different interpolation choices can produce visibly different middle colors even with the same endpoints. Check the destination browser and preserve the exported values when comparing results.</p>
<h2>The composition changes on mobile</h2>
<p>A gradient fills its container, so a wide banner and a tall card can place the same stops differently behind the content. Preview both aspect ratios and adjust the design for readability rather than trying to reproduce one fixed screenshot everywhere.</p>`,
  },
  "gradient-text-contrast": {
    title: "How to check text contrast over a gradient",
    description: "A gradient introduces several background colors behind the same label. Evaluate the area occupied by the text at more than one viewport.",
    canonicalPath: "/guides/gradient-text-contrast",
    body: `<h2>Sample the background behind the text</h2>
<ol>
<li>Preview the backdrop in the <a href="/">Tailwind CSS Gradients editor</a>.</li>
<li>Check both ends of a heading and a point along any brighter stop behind it.</li>
<li>Repeat with your longest heading in its narrow layout, where wrapping may place text over another stop.</li>
</ol>
<p>Use the <a href="/tools/contrast-checker">contrast checker</a> to compare the text with the lightest and darkest relevant samples. If the weakest pair misses your target, adjust the stop, move the text or add a solid surface behind it.</p>
<blockquote>
<p>Tailwind breakpoints can move both the text and the gradient. Check the actual layout.</p>
</blockquote>
<p>For a worked hero, open the <a href="/guides/gradient-hero-example/">gradient hero example</a>.</p>`,
  },
};
