document.addEventListener('DOMContentLoaded', () => {
    const scanBtn = document.getElementById('scanBtn');
    const mysticHand = document.getElementById('mysticHand');
    const techHand = document.getElementById('techHand');
    const mysticOutput = document.getElementById('mysticOutput');
    const techOutput = document.getElementById('techOutput');
    const techCanvas = document.getElementById('techOverlayCanvas');

    // Canvas Setup for AI Visualization
    techCanvas.width = 300;
    techCanvas.height = 400;
    const ctx = techCanvas.getContext('2d');

    // Prediction Database
    const predictions = [
        {
            topic: "Longevity",
            mystic: "The Life Line is deep and unbroken, curving around the Mount of Venus. This indicates a robust vitality and a long earthly journey.",
            tech: "Biometric Scan Analysis:\n> Dermal Ridge Integrity: 98.2%\n> Telomere Proxy Indicator: High\n> Survival Probability Mass Function integrates to > 85 years (Confidence: 0.94)."
        },
        {
            topic: "Intelligence",
            mystic: "The Head Line slopes gently towards the Mount of Moon. You possess a creative intellect and potent imagination.",
            tech: "Neural Correlate Mapping:\n> Palmar Flexion Angle: 34.5°\n> Correlation with divergent thinking patterns: Significant (r=0.78).\n> Cognitive Profile: High plasticity/Creative abundance."
        },
        {
            topic: "Emotion",
            mystic: "The Heart Line is chained at the beginning but clears up. Early emotional turbulence will give way to a stable, profound love.",
            tech: "Affective Computing Model:\n> Atrial-Feature Variance detected in Zone 4.\n> Longitudinal Projection: Initial stochasticity stabilizes at t+5 years.\n> Predicted Relationship Stability Index: increasing monotonically."
        },
        {
            topic: "Destiny",
            mystic: "A faint Fate Line rises from the wrist. Success will come through self-made efforts rather than inheritance.",
            tech: "Socio-Economic Trajectory Inference:\n> Inherited Advantage Vector: Low (0.12).\n> Self-efficacy biological marker: Prominent.\n> Outcome Prediction: Meritocratic ascension likely."
        }
    ];

    scanBtn.addEventListener('click', startScan);

    function startScan() {
        const name = document.getElementById('userName').value || "Subject 01";
        const age = document.getElementById('userAge').value || "Unknown";

        // Reset UI
        mysticOutput.innerHTML = `<p class="mystic-text">Consulting the stars for ${name}...</p>`;
        techOutput.innerHTML = `<p class="tech-text">Initializing Subject: ${name} [Age: ${age}]...</p>`;

        // Start Animations
        mysticHand.classList.add('scanning');
        techHand.classList.add('scanning');
        scanBtn.disabled = true;
        scanBtn.querySelector('.btn-content').innerText = "SCANNING...";

        // AI Canvas Animation Loop
        let animationFrame;
        const startTime = Date.now();

        function drawNetwork() {
            ctx.clearRect(0, 0, techCanvas.width, techCanvas.height);
            ctx.strokeStyle = 'rgba(0, 243, 255, 0.5)';
            ctx.fillStyle = '#00f3ff';

            // Random nodes constrained to Palm Area roughly
            for (let i = 0; i < 5; i++) {
                // Focus points more towards center (150, 200) radius ~80
                const angle = Math.random() * Math.PI * 2;
                const r = Math.random() * 80;
                const x = 150 + r * Math.cos(angle);
                const y = 200 + r * Math.sin(angle);

                ctx.beginPath();
                ctx.arc(x, y, 3, 0, Math.PI * 2);
                ctx.fill();

                // Connect lines
                ctx.beginPath();
                ctx.moveTo(x, y);
                // Connect to another random point nearby
                const x2 = x + (Math.random() - 0.5) * 60;
                const y2 = y + (Math.random() - 0.5) * 60;
                ctx.lineTo(x2, y2);
                ctx.stroke();
            }

            if (Date.now() - startTime < 3000) {
                animationFrame = requestAnimationFrame(drawNetwork);
            } else {
                ctx.clearRect(0, 0, techCanvas.width, techCanvas.height);
            }
        }
        drawNetwork();

        // Process outputs over time
        setTimeout(() => {
            generateResults();
            mysticHand.classList.remove('scanning');
            techHand.classList.remove('scanning');
            scanBtn.disabled = false;
            scanBtn.querySelector('.btn-content').innerText = "INITIATE ANALYSIS";
        }, 3000);
    }

    function generateResults() {
        // Clear previous
        mysticOutput.innerHTML = "";
        techOutput.innerHTML = "";

        // Select 2 random predictions
        const selected = predictions.sort(() => 0.5 - Math.random()).slice(0, 2);

        selected.forEach((pred, index) => {
            // Delay for dramatic effect
            setTimeout(() => {
                // Mystic Output
                const mPara = document.createElement('p');
                mPara.innerHTML = `<strong>${pred.topic}:</strong> ${pred.mystic}`;
                mPara.style.marginBottom = "1rem";
                mPara.style.opacity = 0;
                mysticOutput.appendChild(mPara);
                fadeIn(mPara);

                // Tech Output
                const tPara = document.createElement('p');
                tPara.innerHTML = `<strong>ANALYSIS_MODULE_${pred.topic.toUpperCase()}:</strong>\n${pred.tech}`;
                tPara.style.marginBottom = "1rem";
                tPara.style.fontFamily = "Share Tech Mono";
                tPara.style.opacity = 0;
                techOutput.appendChild(tPara);
                fadeIn(tPara);

            }, index * 1500);
        });

        // Final Conclusion
        setTimeout(() => {
            const warning = document.createElement('div');
            warning.className = "scientific-warning";
            warning.innerHTML = "<br><em>System Note: Both outputs describe the same event. Neither has a known biological mechanism.</em>";
            warning.style.color = "#ff8888";
            warning.style.textAlign = "center";

            // Append to both or just tech? Let's append to tech to be ironic
            techOutput.appendChild(warning);
        }, 3500);
    }

    function fadeIn(element) {
        let op = 0.1;
        const timer = setInterval(function () {
            if (op >= 1) {
                clearInterval(timer);
            }
            element.style.opacity = op;
            element.style.filter = `alpha(opacity=${op * 100})`;
            op += op * 0.1;
        }, 50);
    }
});
