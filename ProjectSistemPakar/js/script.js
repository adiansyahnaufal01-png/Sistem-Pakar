// Knowledge Base - Aturan untuk Forward Chaining
const knowledgeBase = {
    rules: [
        // Aturan berdasarkan tingkat kebugaran dan tujuan
        {
            id: 1,
            conditions: {
                fitnessLevel: 'beginner',
                goal: 'weightLoss'
            },
            conclusion: {
                exercises: [
                    { name: 'Jalan Cepat', duration: '20-30 menit', intensity: 'Rendah', frequency: '3-4x/minggu' },
                    { name: 'Naik Turun Tangga', duration: '10-15 menit', intensity: 'Sedang', frequency: '2-3x/minggu' },
                    { name: 'Marching in Place', duration: '5-10 menit', intensity: 'Rendah', frequency: 'Harian' }
                ],
                notes: 'Program untuk pemula fokus penurunan berat badan dengan intensitas rendah-sedang'
            }
        },
        {
            id: 2,
            conditions: {
                fitnessLevel: 'beginner',
                goal: 'general'
            },
            conclusion: {
                exercises: [
                    { name: 'Jalan Santai', duration: '15-25 menit', intensity: 'Rendah', frequency: '4-5x/minggu' },
                    { name: 'Step Up', duration: '5-10 menit', intensity: 'Rendah', frequency: '2-3x/minggu' },
                    { name: 'Standing Exercises', duration: '10 menit', intensity: 'Rendah', frequency: 'Harian' }
                ],
                notes: 'Program untuk pemula fokus kesehatan umum dengan intensitas ringan'
            }
        },
        {
            id: 3,
            conditions: {
                fitnessLevel: 'intermediate',
                goal: 'weightLoss'
            },
            conclusion: {
                exercises: [
                    { name: 'Jogging', duration: '25-35 menit', intensity: 'Sedang', frequency: '4-5x/minggu' },
                    { name: 'Jumping Jacks', duration: '15-20 menit', intensity: 'Sedang-Tinggi', frequency: '3-4x/minggu' },
                    { name: 'Burpees', duration: '10-15 menit', intensity: 'Tinggi', frequency: '2-3x/minggu' },
                    { name: 'Mountain Climbers', duration: '8-12 menit', intensity: 'Tinggi', frequency: '3x/minggu' }
                ],
                notes: 'Program menengah untuk penurunan berat badan dengan intensitas sedang-tinggi'
            }
        },
        {
            id: 4,
            conditions: {
                fitnessLevel: 'intermediate',
                goal: 'endurance'
            },
            conclusion: {
                exercises: [
                    { name: 'Jogging Interval', duration: '30-40 menit', intensity: 'Sedang-Tinggi', frequency: '4-5x/minggu' },
                    { name: 'Jump Rope', duration: '20-30 menit', intensity: 'Sedang', frequency: '3-4x/minggu' },
                    { name: 'High Knees', duration: '15 menit', intensity: 'Sedang-Tinggi', frequency: '3-4x/minggu' },
                    { name: 'Box Steps', duration: '20 menit', intensity: 'Sedang', frequency: '3x/minggu' }
                ],
                notes: 'Program menengah untuk meningkatkan daya tahan kardiorespirasi'
            }
        },
        {
            id: 5,
            conditions: {
                fitnessLevel: 'advanced',
                goal: 'strength'
            },
            conclusion: {
                exercises: [
                    { name: 'Running', duration: '35-50 menit', intensity: 'Tinggi', frequency: '5-6x/minggu' },
                    { name: 'HIIT Training', duration: '25-35 menit', intensity: 'Sangat Tinggi', frequency: '3-4x/minggu' },
                    { name: 'Squat Jumps', duration: '20 menit', intensity: 'Tinggi', frequency: '4x/minggu' },
                    { name: 'Plyo Lunges', duration: '15-20 menit', intensity: 'Tinggi', frequency: '3x/minggu' }
                ],
                notes: 'Program lanjutan untuk memperkuat otot dengan kardio intensitas tinggi'
            }
        },
        {
            id: 6,
            conditions: {
                fitnessLevel: 'advanced',
                goal: 'endurance'
            },
            conclusion: {
                exercises: [
                    { name: 'Long Distance Running', duration: '45-60 menit', intensity: 'Sedang-Tinggi', frequency: '4-5x/minggu' },
                    { name: 'Interval Sprint', duration: '30-40 menit', intensity: 'Sangat Tinggi', frequency: '2-3x/minggu' },
                    { name: 'Jump Training', duration: '25-30 menit', intensity: 'Tinggi', frequency: '3-4x/minggu' },
                    { name: 'Stair Running', duration: '20-30 menit', intensity: 'Tinggi', frequency: '3x/minggu' }
                ],
                notes: 'Program lanjutan untuk daya tahan maksimal'
            }
        }
    ]
};

// Sistem Pakar dengan Forward Chaining
class CardioExpertSystem {
    constructor() {
        this.facts = {};
        this.firedRules = [];
        this.recommendations = [];
    }

    // Menambahkan fakta ke working memory
    addFacts(userData) {
        this.facts = { ...userData };
        this.calculateBMI();
        this.determineIntensityModifier();
    }

    // Menghitung BMI
    calculateBMI() {
        const heightInMeter = this.facts.height / 100;
        this.facts.bmi = (this.facts.weight / (heightInMeter * heightInMeter)).toFixed(1);
        
        if (this.facts.bmi < 18.5) {
            this.facts.bmiCategory = 'underweight';
        } else if (this.facts.bmi < 25) {
            this.facts.bmiCategory = 'normal';
        } else if (this.facts.bmi < 30) {
            this.facts.bmiCategory = 'overweight';
        } else {
            this.facts.bmiCategory = 'obese';
        }
    }

    // Menentukan modifier intensitas berdasarkan kondisi kesehatan dan usia
    determineIntensityModifier() {
        let modifier = 1.0;
        
        if (this.facts.age > 60) modifier -= 0.2;
        else if (this.facts.age > 45) modifier -= 0.1;

        if (this.facts.healthCondition === 'poor') modifier -= 0.3;
        else if (this.facts.healthCondition === 'fair') modifier -= 0.2;
        else if (this.facts.healthCondition === 'good') modifier -= 0.1;

        this.facts.intensityModifier = Math.max(0.5, modifier);
    }

    // Forward Chaining Engine
    forwardChain() {
        this.firedRules = [];
        this.recommendations = [];

        // Mencari aturan yang cocok
        for (let rule of knowledgeBase.rules) {
            if (this.matchRule(rule)) {
                this.firedRules.push(rule);
                let recommendation = this.applyRule(rule);
                this.recommendations.push(recommendation);
                break; // Ambil aturan pertama yang cocok
            }
        }

        // Jika tidak ada aturan yang cocok, berikan rekomendasi default
        if (this.recommendations.length === 0) {
            this.recommendations.push(this.getDefaultRecommendation());
        }

        // Terapkan modifikasi berdasarkan kondisi khusus
        this.applyModifications();
    }

    // Memeriksa apakah aturan cocok dengan fakta
    matchRule(rule) {
        for (let condition in rule.conditions) {
            if (this.facts[condition] !== rule.conditions[condition]) {
                return false;
            }
        }
        return true;
    }

    // Menerapkan aturan dan menghasilkan rekomendasi
    applyRule(rule) {
        let recommendation = {
            ruleId: rule.id,
            exercises: [...rule.conclusion.exercises],
            notes: rule.conclusion.notes,
            userProfile: {
                bmi: this.facts.bmi,
                bmiCategory: this.facts.bmiCategory,
                intensityModifier: this.facts.intensityModifier
            }
        };

        return recommendation;
    }

    // Rekomendasi default jika tidak ada aturan yang cocok
    getDefaultRecommendation() {
        return {
            ruleId: 'default',
            exercises: [
                { name: 'Jalan Kaki', duration: '20 menit', intensity: 'Rendah', frequency: '3-4x/minggu' },
                { name: 'Peregangan', duration: '10 menit', intensity: 'Rendah', frequency: 'Harian' }
            ],
            notes: 'Rekomendasi umum untuk aktivitas kardio dasar',
            userProfile: {
                bmi: this.facts.bmi,
                bmiCategory: this.facts.bmiCategory,
                intensityModifier: this.facts.intensityModifier
            }
        };
    }

    // Menerapkan modifikasi berdasarkan kondisi khusus
    applyModifications() {
        for (let recommendation of this.recommendations) {
            // Modifikasi berdasarkan waktu yang tersedia
            if (this.facts.timeAvailable === '15-30') {
                recommendation.exercises = recommendation.exercises.map(ex => ({
                    ...ex,
                    duration: this.adjustDuration(ex.duration, 0.7)
                }));
            } else if (this.facts.timeAvailable === '60+') {
                recommendation.exercises = recommendation.exercises.map(ex => ({
                    ...ex,
                    duration: this.adjustDuration(ex.duration, 1.3)
                }));
            }

            // Modifikasi untuk kondisi berat badan berlebih
            if (this.facts.bmiCategory === 'obese' || this.facts.bmiCategory === 'overweight') {
                recommendation.notes += '. Fokus pada pembakaran kalori dan penurunan berat badan secara bertahap.';
                
                // Tambahkan peringatan
                recommendation.warning = 'Konsultasikan dengan dokter sebelum memulai program latihan intensif.';
            }

            // Modifikasi berdasarkan usia
            if (this.facts.age > 50) {
                recommendation.notes += '. Program disesuaikan untuk usia senior dengan penekanan pada keamanan.';
            }
        }
    }

    // Menyesuaikan durasi latihan
    adjustDuration(originalDuration, factor) {
        // Parse duration string dan adjust
        let match = originalDuration.match(/(\d+)(-\d+)?/);
        if (match) {
            let minDuration = parseInt(match[1]) * factor;
            let maxDuration = match[2] ? parseInt(match[2].substring(1)) * factor : minDuration;
            
            if (match[2]) {
                return `${Math.round(minDuration)}-${Math.round(maxDuration)} menit`;
            } else {
                return `${Math.round(minDuration)} menit`;
            }
        }
        return originalDuration;
    }

    // Mendapatkan proses inference untuk ditampilkan
    getInferenceProcess() {
        let process = [];
        
        process.push(`FAKTA: Usia=${this.facts.age}, Tingkat Kebugaran=${this.facts.fitnessLevel}, Tujuan=${this.facts.goal}`);
        process.push(`BMI: ${this.facts.bmi} (${this.facts.bmiCategory})`);
        process.push(`Modifier Intensitas: ${this.facts.intensityModifier.toFixed(2)}`);
        
        for (let rule of this.firedRules) {
            process.push(`ATURAN ${rule.id} DIPICU: ${JSON.stringify(rule.conditions)}`);
        }
        
        if (this.firedRules.length === 0) {
            process.push('ATURAN DEFAULT DIGUNAKAN: Tidak ada aturan spesifik yang cocok');
        }
        
        return process;
    }
}

// Event Listeners dan DOM Manipulation
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('userForm');
    const resultsDiv = document.getElementById('results');
    const recommendationOutput = document.getElementById('recommendationOutput');
    const inferenceProcess = document.getElementById('inferenceProcess');
    const resetBtn = document.getElementById('resetBtn');

    // Expert System Instance
    const expertSystem = new CardioExpertSystem();

    // Form Submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Collect form data
        const formData = new FormData(form);
        const userData = {};
        
        for (let [key, value] of formData.entries()) {
            if (key === 'age' || key === 'weight' || key === 'height') {
                userData[key] = parseInt(value);
            } else {
                userData[key] = value;
            }
        }

        // Run expert system
        expertSystem.addFacts(userData);
        expertSystem.forwardChain();

        // Display results
        displayRecommendations(expertSystem.recommendations);
        displayInferenceProcess(expertSystem.getInferenceProcess());

        // Show results and hide form
        document.querySelector('.form-container').style.display = 'none';
        resultsDiv.style.display = 'block';
        resultsDiv.scrollIntoView({ behavior: 'smooth' });
    });

    // Reset button
    resetBtn.addEventListener('click', function() {
        form.reset();
        resultsDiv.style.display = 'none';
        document.querySelector('.form-container').style.display = 'block';
        document.querySelector('.form-container').scrollIntoView({ behavior: 'smooth' });
    });

    // Display recommendations
    function displayRecommendations(recommendations) {
        recommendationOutput.innerHTML = '';
        
        recommendations.forEach((rec, index) => {
            const recCard = document.createElement('div');
            recCard.className = 'recommendation-card';
            
            let warningHtml = rec.warning ? `<div class="warning">${rec.warning}</div>` : '';
            
            recCard.innerHTML = `
                <h3>Rekomendasi Program Latihan #${index + 1}</h3>
                <ul class="exercise-list">
                    ${rec.exercises.map(exercise => `
                        <li>
                            <span class="exercise-name">${exercise.name}</span>
                            <span class="exercise-details">
                                ${exercise.duration} | ${exercise.intensity} | ${exercise.frequency}
                            </span>
                        </li>
                    `).join('')}
                </ul>
                <p><strong>Catatan:</strong> ${rec.notes}</p>
                <p><strong>Profil Anda:</strong> BMI ${rec.userProfile.bmi} (${rec.userProfile.bmiCategory}), 
                   Modifier Intensitas: ${rec.userProfile.intensityModifier.toFixed(2)}</p>
                ${warningHtml}
            `;
            
            recommendationOutput.appendChild(recCard);
        });
    }

    // Display inference process
    function displayInferenceProcess(process) {
        inferenceProcess.innerHTML = `
            <div class="inference-process">
                <h3>Proses Inferensi Forward Chaining</h3>
                ${process.map(step => `<div class="rule-fired">${step}</div>`).join('')}
            </div>
        `;
    }
});