# FinQuest: Gamified Goal-Based Finance Assistant 🌱💰

Welcome to FinQuest! A gamified personal finance tool designed specifically for students that transforms saving and spending decisions into an interactive journey.

## 🎯 Problem Statement

Students often face these financial challenges:
- **Lack financial literacy and guidance** - Don't know where to start with personal finance
- **Decision paralysis** - Don't know which credit card, subscription, or savings strategy is right for them
- **Poor tracking habits** - Struggle to track spending and plan for goals (trips, budgeting, emergency funds)
- **Information overload** - End up making wrong choices or doing nothing due to overwhelming information

## 💡 Solution Overview

FinQuest transforms financial planning into an engaging, game-like experience where users can:
- **Set meaningful goals** (Europe trip, monthly budget, emergency savings)
- **Experiment with recommendations** (cancel Netflix, cut coffee, switch to student Spotify)
- **Visualize outcomes instantly** with "What-if" simulations
- **Track progress and streaks** via subgoals
- **Stay motivated** with a garden-themed gamification system

## ✨ Key Features

### 🎯 Goal Setting Flow
- Interactive goal creation with amount and timeline input
- Multiple AI-generated saving strategies
- Real-time "What-if" simulator showing impact of each choice
- Customizable subgoals that contribute to main objectives

### 🏠 Homepage Dashboard
- **Center**: Active goal progress bar with visual feedback
- **Left**: Complete list of goals with progress and streak tracking
- **Right**: Beautiful garden visualization that grows with your success
- **Bottom**: Quick access to spending visualization tools

### 🤖 Auto-Visualization Agent
- Dynamic analytics of spending categories
- Personalized recommendations based on spending patterns
- Smart suggestions like "You spend a lot on gas → consider XYZ credit card"

### 🎮 Gamification Layer
- **Streaks** make flowers bloom in your garden
- **Achieving subgoals** brings butterflies to your garden
- **Completing main goals** triggers celebration animations

## 🛠️ Technologies Used

### Frontend
- **React** - Modern, component-based UI framework
- **Tailwind CSS** - Utility-first CSS framework for responsive design

### Backend
- **FastAPI/Flask** - High-performance Python web framework

### Data & Integrations
- **Plaid API** - Real transaction data (with mock data fallback for demo)
- **Matplotlib/Plotly** - Advanced data visualization and charting
- **LangChain + LLM** - AI-powered dynamic chart generation

### Gamification & State Management
- **Custom tracking module** - Goal and subgoal progress management

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- [Python 3.8+](https://python.org/)
- [Node.js 16+](https://nodejs.org/)
- [Git](https://git-scm.com/)

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/akki8602/VTHacks25.git
   cd VTHacks25
   ```

2. Set up the backend
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

3. Set up the frontend
   ```bash
   cd frontend
   npm install
   ```

4. Configure environment variables
   ```bash
   # Create .env file with your API keys
   cp .env.example .env
   # Add your Plaid API credentials and other configuration
   ```

5. Run the application
   ```bash
   # Terminal 1: Start backend
   cd backend
   python main.py
   
   # Terminal 2: Start frontend
   cd frontend
   npm start
   ```

## 📖 Usage

1. **Create Your Account** - Sign up and set up your financial profile
2. **Set Your First Goal** - Choose from templates like "Emergency Fund" or "Dream Vacation"
3. **Explore Strategies** - Use the "What-if" simulator to see different saving approaches
4. **Track Progress** - Watch your garden grow as you hit milestones and maintain streaks
5. **Get Recommendations** - Let our AI agent analyze your spending and suggest optimizations

## 🌟 Unique Value Proposition

- **AI + Gamification Blend** - Unlike plain budgeting apps, FinQuest combines intelligent recommendations with engaging game mechanics
- **Visualization-First Approach** - Users immediately see why a recommendation matters through interactive charts
- **Simple Metaphors** - Garden themes and streaks make finance approachable and fun

## 🎯 Impact

- **Empowers students** to build healthy financial habits early in life
- **Reduces decision fatigue** by providing personalized, actionable steps
- **Makes saving engaging** through gamification and visual feedback

## 🔮 Future Extensions

- **Peer Savings Challenges** - Leaderboards and social competitions
- **Bank Partnerships** - Real student offers and financial product integration
- **AI Subscription Management** - Automatic detection and cancellation recommendations
- **Social Sharing** - Exportable progress visuals for celebrating achievements

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Mokshitha** - [@akki8602](https://github.com/akki8602) - Project Lead & Full-Stack Developer
- *Add other team members here*

## 🏆 VTHacks25 Submission

This project was created for VTHacks25, focusing on solving real-world problems through innovative technology solutions. FinQuest addresses the critical need for financial literacy among students by making personal finance management engaging and accessible.

## 🙏 Acknowledgments

- **VTHacks organizers** for providing an amazing platform to innovate
- **Mentors and volunteers** who guided us throughout the hackathon
- **Plaid API** for enabling seamless financial data integration
- **OpenAI/LangChain** for powering our AI recommendation engine
- **React and Tailwind communities** for excellent documentation and resources

---

🌱 **Start your financial journey today!** If you found FinQuest helpful, please consider giving it a ⭐

*Made with 💚 for students, by students*
