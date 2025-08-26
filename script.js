document.addEventListener('DOMContentLoaded', function() {
            // D3 script for section 2
            if (document.getElementById("reactance-diagram")) {
                const svg2 = d3.select("#reactance-diagram").append("svg").attr("width", "100%").attr("height", "100%").attr("viewBox", "0 0 600 200");
                svg2.append("defs").append("marker").attr("id", "arrowhead-ar").attr("viewBox", "0 -5 10 10").attr("refX", 8).attr("refY", 0).attr("orient", "auto").attr("markerWidth", 6).attr("markerHeight", 6).append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", "#FFCF00");
                const boxWidth = 120, boxHeight = 60, boxY = 70;
                svg2.append("rect").attr("x", 440).attr("y", boxY).attr("width", boxWidth).attr("height", boxHeight).attr("rx", 5).attr("fill", "#FF6B35").attr("opacity", 0.9);
                svg2.append("rect").attr("x", 240).attr("y", boxY).attr("width", boxWidth).attr("height", boxHeight).attr("rx", 5).attr("fill", "#4A0E4E").attr("opacity", 0.9);
                svg2.append("rect").attr("x", 40).attr("y", boxY).attr("width", boxWidth).attr("height", boxHeight).attr("rx", 5).attr("fill", "#A7E8BD").attr("opacity", 0.9);
                svg2.append("line").attr("x1", 440).attr("y1", boxY + boxHeight/2).attr("x2", 360).attr("y2", boxY + boxHeight/2).attr("stroke", "#FFCF00").attr("stroke-width", 2).attr("marker-end", "url(#arrowhead-ar)");
                svg2.append("line").attr("x1", 240).attr("y1", boxY + boxHeight/2).attr("x2", 160).attr("y2", boxY + boxHeight/2).attr("stroke", "#FFCF00").attr("stroke-width", 2).attr("marker-end", "url(#arrowhead-ar)");
                svg2.append("text").attr("x", 500).attr("y", 105).attr("text-anchor", "middle").attr("fill", "white").attr("font-size", "14px").text("رسالة إقناعية");
                svg2.append("text").attr("x", 300).attr("y", 105).attr("text-anchor", "middle").attr("fill", "white").attr("font-size", "14px").text("مفاعلة");
                svg2.append("text").attr("x", 100).attr("y", 105).attr("text-anchor", "middle").attr("fill", "white").attr("font-size", "14px").text("سلوك معاكس");
            }

            // D3 script for A/B testing process
            if (document.getElementById("ab-testing-process")) {
                const svg_ab = d3.select("#ab-testing-process").append("svg").attr("width", "100%").attr("height", "100%").attr("viewBox", "0 0 600 200");
                const boxWidth = 120, boxHeight = 40, startX = 50, startY = 70, gap = 50;

                // Define markers for arrows
                svg_ab.append("defs").append("marker")
                    .attr("id", "arrowhead-ab")
                    .attr("viewBox", "0 -5 10 10")
                    .attr("refX", 5)
                    .attr("refY", 0)
                    .attr("orient", "auto")
                    .attr("markerWidth", 8)
                    .attr("markerHeight", 8)
                    .append("path")
                    .attr("d", "M0,-5L10,0L0,5")
                    .attr("fill", "#A7E8BD");

                // Process steps
                const steps = [
                    { name: "صياغة الرسائل", color: "#FF6B35" },
                    { name: "تقسيم الجمهور", color: "#FFCF00" },
                    { name: "القياس", color: "#A7E8BD" },
                    { name: "التحليل", color: "#4A0E4E" }
                ];

                steps.forEach((step, i) => {
                    const x = startX + i * (boxWidth + gap);
                    svg_ab.append("rect")
                        .attr("x", x)
                        .attr("y", startY)
                        .attr("width", boxWidth)
                        .attr("height", boxHeight)
                        .attr("rx", 5)
                        .attr("fill", step.color)
                        .attr("opacity", 0.8);
                    svg_ab.append("text")
                        .attr("x", x + boxWidth / 2)
                        .attr("y", startY + boxHeight / 2)
                        .attr("text-anchor", "middle")
                        .attr("dominant-baseline", "central")
                        .attr("fill", "white")
                        .attr("font-size", "12px")
                        .text(step.name);
                    
                    if (i < steps.length - 1) {
                        svg_ab.append("line")
                            .attr("x1", x + boxWidth)
                            .attr("y1", startY + boxHeight/2)
                            .attr("x2", x + boxWidth + gap)
                            .attr("y2", startY + boxHeight/2)
                            .attr("stroke", "#A7E8BD")
                            .attr("stroke-width", 2)
                            .attr("marker-end", "url(#arrowhead-ab)");
                    }
                });
            }

            // D3 script for balance visualization
            if (document.getElementById("balance-visualization")) {
                const svg_balance = d3.select("#balance-visualization").append("svg").attr("width", "100%").attr("height", "100%").attr("viewBox", "0 0 600 150");
                const scaleY = 100;

                // Create balance beam
                svg_balance.append("line")
                    .attr("x1", 150)
                    .attr("y1", scaleY)
                    .attr("x2", 450)
                    .attr("y2", scaleY)
                    .attr("stroke", "#FFF")
                    .attr("stroke-width", 5)
                    .attr("stroke-linecap", "round");

                // Create fulcrum
                svg_balance.append("polygon")
                    .attr("points", "290,100 310,100 300,120")
                    .attr("fill", "#FFF");

                // Risk side
                svg_balance.append("rect")
                    .attr("x", 120)
                    .attr("y", scaleY - 50)
                    .attr("width", 80)
                    .attr("height", 40)
                    .attr("rx", 5)
                    .attr("fill", "#FF6B35")
                    .attr("opacity", 0.7);
                svg_balance.append("text")
                    .attr("x", 160)
                    .attr("y", scaleY - 20)
                    .attr("text-anchor", "middle")
                    .attr("fill", "white")
                    .attr("font-size", "14px")
                    .text("المخاطر");
                
                // Reward side
                svg_balance.append("rect")
                    .attr("x", 400)
                    .attr("y", scaleY - 50)
                    .attr("width", 80)
                    .attr("height", 40)
                    .attr("rx", 5)
                    .attr("fill", "#A7E8BD")
                    .attr("opacity", 0.7);
                svg_balance.append("text")
                    .attr("x", 440)
                    .attr("y", scaleY - 20)
                    .attr("text-anchor", "middle")
                    .attr("fill", "white")
                    .attr("font-size", "14px")
                    .text("النتائج");
            }
        });

document.addEventListener('DOMContentLoaded', () => {
            // Interactive Tool Logic
            const promptInput = document.getElementById('promptInput');
            const generateBtn = document.getElementById('generateBtn');
            const resultBox = document.getElementById('resultBox');
            const resultText = document.getElementById('resultText');
            const buttonText = document.getElementById('buttonText');
            const loader = document.getElementById('loader');

            generateBtn.addEventListener('click', async () => {
                const userPrompt = promptInput.value;
                if (!userPrompt.trim()) {
                    resultText.textContent = "الرجاء إدخال رسالة تسويقية.";
                    resultBox.classList.add('opacity-100');
                    return;
                }

                buttonText.classList.add('hidden');
                loader.classList.remove('hidden');
                generateBtn.disabled = true;

                const prompt = `حول هذه الرسالة التسويقية إلى رسالة تستخدم مبدأ علم النفس العكسي. اجعل الرسالة قصيرة، جذابة، وغير مباشرة، مع الاعتراف بالعيوب أو عدم تشجيع الشراء بشكل طفيف لإثارة الفضول. الرسالة الأصلية هي: "${userPrompt}"`;

                const payload = {
                    contents: [{
                        parts: [{ text: prompt }]
                    }]
                };

                const apiKey = "";
                const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

                try {
                    let response = await fetch(apiUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    // Implement exponential backoff for retries
                    let retries = 0;
                    const maxRetries = 5;
                    while (!response.ok && retries < maxRetries) {
                        const delay = Math.pow(2, retries) * 1000;
                        await new Promise(resolve => setTimeout(resolve, delay));
                        response = await fetch(apiUrl, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(payload)
                        });
                        retries++;
                    }

                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`);
                    }

                    const result = await response.json();
                    const generatedText = result?.candidates?.[0]?.content?.parts?.[0]?.text || "لم يتمكن من إنشاء رسالة. الرجاء المحاولة مرة أخرى.";

                    resultText.textContent = generatedText;
                    resultBox.classList.add('opacity-100');

                } catch (error) {
                    console.error('Error generating text:', error);
                    resultText.textContent = "حدث خطأ أثناء الاتصال بالخادم. الرجاء المحاولة مرة أخرى.";
                    resultBox.classList.add('opacity-100');
                } finally {
                    loader.classList.add('hidden');
                    buttonText.classList.remove('hidden');
                    generateBtn.disabled = false;
                }
            });
        });
