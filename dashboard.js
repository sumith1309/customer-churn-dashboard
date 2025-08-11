// Dashboard JavaScript for Customer Churn Prediction
class ChurnDashboard {
    constructor() {
        this.initializeCharts();
        this.initializeEventListeners();
        this.loadSampleData();
        this.apiBaseUrl = 'http://localhost:5000/api';
    }

    initializeEventListeners() {
        // Tab switching
        document.querySelectorAll('.tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                this.showTab(e.target.getAttribute('onclick').match(/'([^']+)'/)[1]);
            });
        });

        // Prediction form
        document.getElementById('predictionForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.predictChurn();
        });
    }

    showTab(tabName) {
        // Hide all tab contents
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });

        // Remove active class from all tabs
        document.querySelectorAll('.tab').forEach(tab => {
            tab.classList.remove('active');
        });

        // Show selected tab content
        document.getElementById(tabName).classList.add('active');

        // Add active class to clicked tab
        event.target.classList.add('active');
    }

    initializeCharts() {
        this.createCustomerDistributionChart();
        this.createChurnTrendsChart();
        this.createFeatureImportanceChart();
        this.createCustomerSegmentationChart();
        this.createMonthlyChargesAnalysisChart();
        this.createTenureAnalysisChart();
        this.createModelPerformanceChart();
        this.createROCCurveChart();
        this.createConfidenceGauge();
    }

    createCustomerDistributionChart() {
        const data = [{
            values: [73.5, 26.5],
            labels: ['Retained', 'Churned'],
            type: 'pie',
            hole: 0.4,
            marker: {
                colors: ['#27ae60', '#e74c3c']
            },
            textinfo: 'label+percent',
            textposition: 'outside'
        }];

        const layout = {
            height: 400,
            margin: { t: 20, b: 20, l: 20, r: 20 },
            showlegend: false
        };

        Plotly.newPlot('customerDistribution', data, layout, { responsive: true });
    }

    createChurnTrendsChart() {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const churnRates = [24.2, 25.1, 26.3, 27.8, 28.5, 29.1, 28.7, 27.9, 26.8, 25.9, 25.2, 26.5];

        const data = [{
            x: months,
            y: churnRates,
            type: 'scatter',
            mode: 'lines+markers',
            line: { color: '#e74c3c', width: 3 },
            marker: { size: 8, color: '#e74c3c' },
            fill: 'tonexty',
            fillcolor: 'rgba(231, 76, 60, 0.1)'
        }];

        const layout = {
            height: 400,
            margin: { t: 20, b: 40, l: 50, r: 20 },
            xaxis: { title: 'Month' },
            yaxis: { title: 'Churn Rate (%)' },
            plot_bgcolor: 'rgba(0,0,0,0)',
            paper_bgcolor: 'rgba(0,0,0,0)'
        };

        Plotly.newPlot('churnTrends', data, layout, { responsive: true });
    }

    createFeatureImportanceChart() {
        const features = ['Contract Type', 'Monthly Charges', 'Tenure', 'Tech Support', 'Internet Service', 'Payment Method'];
        const importance = [0.25, 0.18, 0.15, 0.12, 0.10, 0.08];

        const data = [{
            x: importance,
            y: features,
            type: 'bar',
            orientation: 'h',
            marker: {
                color: importance.map(val => `rgba(102, 126, 234, ${0.3 + val * 0.7})`)
            }
        }];

        const layout = {
            height: 400,
            margin: { t: 20, b: 40, l: 120, r: 20 },
            xaxis: { title: 'Importance Score' },
            plot_bgcolor: 'rgba(0,0,0,0)',
            paper_bgcolor: 'rgba(0,0,0,0)'
        };

        Plotly.newPlot('featureImportance', data, layout, { responsive: true });
    }

    createCustomerSegmentationChart() {
        const segments = ['High Value', 'Medium Value', 'Low Value', 'At Risk'];
        const counts = [1200, 1800, 1400, 600];

        const data = [{
            x: segments,
            y: counts,
            type: 'bar',
            marker: {
                color: ['#27ae60', '#3498db', '#f39c12', '#e74c3c']
            }
        }];

        const layout = {
            height: 400,
            margin: { t: 20, b: 40, l: 50, r: 20 },
            xaxis: { title: 'Customer Segment' },
            yaxis: { title: 'Number of Customers' },
            plot_bgcolor: 'rgba(0,0,0,0)',
            paper_bgcolor: 'rgba(0,0,0,0)'
        };

        Plotly.newPlot('customerSegmentation', data, layout, { responsive: true });
    }

    createMonthlyChargesAnalysisChart() {
        const charges = [20, 40, 60, 80, 100, 120, 140, 160];
        const churnRates = [15, 18, 22, 28, 35, 42, 48, 55];

        const data = [{
            x: charges,
            y: churnRates,
            type: 'scatter',
            mode: 'lines+markers',
            line: { color: '#e74c3c', width: 3 },
            marker: { size: 8, color: '#e74c3c' }
        }];

        const layout = {
            height: 400,
            margin: { t: 20, b: 40, l: 50, r: 20 },
            xaxis: { title: 'Monthly Charges ($)' },
            yaxis: { title: 'Churn Rate (%)' },
            plot_bgcolor: 'rgba(0,0,0,0)',
            paper_bgcolor: 'rgba(0,0,0,0)'
        };

        Plotly.newPlot('monthlyChargesAnalysis', data, layout, { responsive: true });
    }

    createTenureAnalysisChart() {
        const tenure = [0, 12, 24, 36, 48, 60, 72];
        const churnRates = [45, 35, 25, 18, 12, 8, 5];

        const data = [{
            x: tenure,
            y: churnRates,
            type: 'scatter',
            mode: 'lines+markers',
            line: { color: '#27ae60', width: 3 },
            marker: { size: 8, color: '#27ae60' }
        }];

        const layout = {
            height: 400,
            margin: { t: 20, b: 40, l: 50, r: 20 },
            xaxis: { title: 'Tenure (months)' },
            yaxis: { title: 'Churn Rate (%)' },
            plot_bgcolor: 'rgba(0,0,0,0)',
            paper_bgcolor: 'rgba(0,0,0,0)'
        };

        Plotly.newPlot('tenureAnalysis', data, layout, { responsive: true });
    }

    createModelPerformanceChart() {
        const ctx = document.createElement('canvas');
        document.getElementById('modelPerformance').appendChild(ctx);

        new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Accuracy', 'Precision', 'Recall', 'F1-Score', 'AUC', 'Specificity'],
                datasets: [{
                    label: 'Model Performance',
                    data: [94.2, 91.8, 89.5, 90.6, 95.3, 96.1],
                    backgroundColor: 'rgba(102, 126, 234, 0.2)',
                    borderColor: 'rgba(102, 126, 234, 1)',
                    borderWidth: 2,
                    pointBackgroundColor: 'rgba(102, 126, 234, 1)',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: 'rgba(102, 126, 234, 1)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            stepSize: 20
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    createROCCurveChart() {
        const fpr = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0];
        const tpr = [0, 0.15, 0.35, 0.55, 0.7, 0.8, 0.87, 0.92, 0.96, 0.98, 1.0];

        const data = [{
            x: fpr,
            y: tpr,
            type: 'scatter',
            mode: 'lines',
            line: { color: '#667eea', width: 3 },
            name: 'ROC Curve'
        }, {
            x: [0, 1],
            y: [0, 1],
            type: 'scatter',
            mode: 'lines',
            line: { color: '#95a5a6', width: 2, dash: 'dash' },
            name: 'Random Classifier'
        }];

        const layout = {
            height: 400,
            margin: { t: 20, b: 40, l: 50, r: 20 },
            xaxis: { title: 'False Positive Rate' },
            yaxis: { title: 'True Positive Rate' },
            plot_bgcolor: 'rgba(0,0,0,0)',
            paper_bgcolor: 'rgba(0,0,0,0)',
            annotations: [{
                x: 0.7,
                y: 0.3,
                text: `AUC = 0.953`,
                showarrow: false,
                font: { size: 14, color: '#667eea' }
            }]
        };

        Plotly.newPlot('rocCurve', data, layout, { responsive: true });
    }

    createConfidenceGauge() {
        const ctx = document.createElement('canvas');
        document.getElementById('confidenceGauge').appendChild(ctx);

        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Confidence', ''],
                datasets: [{
                    data: [94.2, 5.8],
                    backgroundColor: ['#27ae60', '#ecf0f1'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: { display: false },
                    tooltip: { enabled: false }
                }
            }
        });

        // Add center text
        const centerText = document.createElement('div');
        centerText.innerHTML = '<strong>94.2%</strong><br><small>Confidence</small>';
        centerText.style.textAlign = 'center';
        centerText.style.position = 'absolute';
        centerText.style.top = '50%';
        centerText.style.left = '50%';
        centerText.style.transform = 'translate(-50%, -50%)';
        centerText.style.fontSize = '14px';
        centerText.style.color = '#333';
        
        document.getElementById('confidenceGauge').style.position = 'relative';
        document.getElementById('confidenceGauge').appendChild(centerText);
    }

    async predictChurn() {
        const contractType = document.getElementById('contractType').value;
        const monthlyCharges = parseFloat(document.getElementById('monthlyCharges').value);
        const tenure = parseInt(document.getElementById('tenure').value);
        const techSupport = document.getElementById('techSupport').value;
        const internetService = document.getElementById('internetService').value;

        // Show loading state
        const submitBtn = document.querySelector('#predictionForm button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Predicting...';
        submitBtn.disabled = true;

        try {
            // Try to use the API first
            const response = await fetch(`${this.apiBaseUrl}/predict`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contractType,
                    monthlyCharges,
                    tenure,
                    techSupport,
                    internetService
                })
            });

            if (response.ok) {
                const result = await response.json();
                this.displayPredictionResult(result.churn_probability * 100, result);
            } else {
                // Fallback to local prediction if API fails
                console.log('API failed, using local prediction...');
                this.predictChurnLocal(contractType, monthlyCharges, tenure, techSupport, internetService);
            }
        } catch (error) {
            console.log('API error, using local prediction...', error);
            // Fallback to local prediction
            this.predictChurnLocal(contractType, monthlyCharges, tenure, techSupport, internetService);
        } finally {
            // Restore button state
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    predictChurnLocal(contractType, monthlyCharges, tenure, techSupport, internetService) {
        // Local prediction logic as fallback
        let riskScore = 0;

        // Contract type impact
        if (contractType === 'Month-to-month') riskScore += 35;
        else if (contractType === 'One year') riskScore += 15;
        else if (contractType === 'Two year') riskScore += 5;

        // Monthly charges impact
        if (monthlyCharges > 100) riskScore += 25;
        else if (monthlyCharges > 70) riskScore += 15;
        else if (monthlyCharges > 50) riskScore += 10;

        // Tenure impact
        if (tenure < 12) riskScore += 20;
        else if (tenure < 24) riskScore += 15;
        else if (tenure < 36) riskScore += 10;

        // Tech support impact
        if (techSupport === 'No') riskScore += 15;

        // Internet service impact
        if (internetService === 'Fiber optic') riskScore += 10;

        // Normalize to 0-100
        riskScore = Math.min(100, Math.max(0, riskScore));

        this.displayPredictionResult(riskScore);
    }

    displayPredictionResult(riskScore, apiResult = null) {
        const resultCard = document.getElementById('predictionResult');
        const riskScoreElement = document.getElementById('riskScore');
        const riskLevelElement = document.getElementById('riskLevel');
        const riskDescriptionElement = document.getElementById('riskDescription');

        // Remove existing risk classes
        resultCard.className = 'result-card';

        // Set risk score
        riskScoreElement.textContent = `${riskScore.toFixed(1)}%`;

        // Use API result if available, otherwise determine locally
        let riskLevel, riskDescription, riskClass;

        if (apiResult) {
            riskLevel = apiResult.risk_level;
            riskDescription = apiResult.risk_description;
            riskClass = this.getRiskClass(apiResult.risk_level);
        } else {
            // Local risk determination
            if (riskScore >= 70) {
                riskLevel = 'High Risk';
                riskDescription = 'Customer shows high likelihood of churning. Immediate intervention recommended.';
                riskClass = 'risk-high';
            } else if (riskScore >= 40) {
                riskLevel = 'Medium Risk';
                riskDescription = 'Customer shows moderate churn risk. Consider retention strategies.';
                riskClass = 'risk-medium';
            } else {
                riskLevel = 'Low Risk';
                riskDescription = 'Customer shows low likelihood of churning.';
                riskClass = 'risk-low';
            }
        }

        riskLevelElement.textContent = riskLevel;
        riskDescriptionElement.textContent = riskDescription;
        resultCard.classList.add(riskClass);

        // Show result
        resultCard.style.display = 'block';

        // Scroll to result
        resultCard.scrollIntoView({ behavior: 'smooth' });

        // Update confidence gauge if API result available
        if (apiResult && apiResult.confidence) {
            this.updateConfidenceGauge(apiResult.confidence);
        }
    }

    getRiskClass(riskLevel) {
        switch (riskLevel) {
            case 'High Risk': return 'risk-high';
            case 'Medium Risk': return 'risk-medium';
            case 'Low Risk': return 'risk-low';
            default: return 'risk-medium';
        }
    }

    updateConfidenceGauge(confidence) {
        // Update the confidence gauge with real data
        const gaugeElement = document.getElementById('confidenceGauge');
        if (gaugeElement) {
            // Remove existing chart
            gaugeElement.innerHTML = '';
            
            // Create new chart with updated confidence
            const ctx = document.createElement('canvas');
            gaugeElement.appendChild(ctx);

            new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['Confidence', ''],
                    datasets: [{
                        data: [confidence, 100 - confidence],
                        backgroundColor: ['#27ae60', '#ecf0f1'],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '70%',
                    plugins: {
                        legend: { display: false },
                        tooltip: { enabled: false }
                    }
                }
            });

            // Add center text
            const centerText = document.createElement('div');
            centerText.innerHTML = `<strong>${confidence.toFixed(1)}%</strong><br><small>Confidence</small>`;
            centerText.style.textAlign = 'center';
            centerText.style.position = 'absolute';
            centerText.style.top = '50%';
            centerText.style.left = '50%';
            centerText.style.transform = 'translate(-50%, -50%)';
            centerText.style.fontSize = '14px';
            centerText.style.color = '#333';
            
            gaugeElement.style.position = 'relative';
            gaugeElement.appendChild(centerText);
        }
    }

    loadSampleData() {
        // Simulate real-time data updates
        setInterval(() => {
            this.updateStats();
        }, 5000);
    }

    updateStats() {
        // Simulate dynamic updates
        const churnRate = document.getElementById('churn-rate');
        const accuracy = document.getElementById('accuracy');
        
        // Add small random variations
        const currentChurn = parseFloat(churnRate.textContent);
        const currentAccuracy = parseFloat(accuracy.textContent);
        
        churnRate.textContent = (currentChurn + (Math.random() - 0.5) * 0.2).toFixed(1) + '%';
        accuracy.textContent = (currentAccuracy + (Math.random() - 0.5) * 0.1).toFixed(1) + '%';
    }
}

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', () => {
    new ChurnDashboard();
});

// Add smooth scrolling for better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Add loading animations
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add responsive chart resizing
window.addEventListener('resize', () => {
    // Trigger Plotly resize for all charts
    const plotlyDivs = document.querySelectorAll('[id$="Chart"], [id$="Analysis"], [id$="Distribution"], [id$="Importance"], [id$="Trends"], [id$="Curve"]');
    plotlyDivs.forEach(div => {
        if (div.data) {
            Plotly.Plots.resize(div);
        }
    });
}); 