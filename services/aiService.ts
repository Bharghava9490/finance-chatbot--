import { UserPersona, MessageCategory } from '../types';

interface AIResponse {
  content: string;
  category: MessageCategory;
  suggestions?: string[];
}

const studentResponses = {
  savings: [
    "Hey! Starting to save as a student is awesome! 🎉 Even if it's just $20-50 a month, you're building a super important habit. Try the 'pay yourself first' method - when you get money (job, family, etc.), immediately put some aside before you spend on anything else. \n\nStart with a goal like saving $500 for emergencies. That might seem like a lot, but broken down it's just $42/month! You've got this! 💪",
    "Saving money in college is totally doable! Here's my student-friendly game plan: \n\n1. Open a high-yield savings account (even if it's just $25 to start)\n2. Use the 'round up' trick - round up purchases and save the change\n3. Take advantage of student discounts EVERYWHERE\n4. Cook more, eat out less (meal prep is your friend!)\n\nRemember, every dollar you save now grows over time. Future you will thank present you! 🌟"
  ],
  budgeting: [
    "Budgeting doesn't have to be scary or super strict! Think of it as a spending plan that helps you afford the things you actually care about. 📱\n\nTry the simple 50/30/20 approach:\n- 50% for needs (rent, food, textbooks)\n- 30% for wants (coffee, movies, clothes)\n- 20% for savings\n\nUse apps like Mint or even just a notebook to track where your money goes for a week. You might be surprised! The key is being honest with yourself and adjusting as you learn.",
    "Let's make budgeting fun and actually stick! 🎯 Start by tracking your spending for just one week - don't judge, just observe. Then categorize everything into 'needs' vs 'wants'.\n\nStudent budget hacks:\n- Use the envelope method (physical or digital)\n- Set up automatic transfers to savings\n- Plan for textbooks and school expenses\n- Build in some fun money so you don't feel deprived\n\nRemember, a budget isn't about restriction - it's about making your money work for YOUR priorities!"
  ],
  investments: [
    "Love that you're thinking about investing early! Time is your biggest advantage right now. ⏰\n\nFor students, I'd suggest starting with:\n1. A Roth IRA (tax-free growth!)\n2. Low-cost index funds\n3. Start with just $25-50/month\n\nThink long-term - you don't need to pick individual stocks. Broad market index funds are perfect for beginners. The earlier you start, the more compound interest works its magic. Even $100/month starting now could be worth hundreds of thousands by retirement! 🚀",
    "Investing as a student = smart move! 🧠 Here's the beginner-friendly approach:\n\nStart with the basics:\n- Emergency fund first (at least $1,000)\n- Then open a Roth IRA\n- Invest in total stock market index funds\n- Set up automatic monthly contributions\n\nDon't stress about timing the market or finding the 'perfect' stock. Consistent investing in diversified funds wins the long game. Apps like Acorns or starting with $1 in fractional shares make it super accessible. The best time to start was yesterday, the second best time is today!"
  ],
  taxes: [
    "Taxes as a student are usually pretty straightforward, but there are some sweet benefits you might not know about! 📚\n\nKey things:\n- You might get money back (refund!) if taxes were taken from your job\n- American Opportunity Tax Credit can give you up to $2,500 for college expenses\n- Keep receipts for textbooks and supplies\n- If you're working, you still might be your parents' dependent\n\nFile even if you made very little money - you might get a refund! And don't stress about doing them yourself - there are free filing options for students.",
    "Tax time doesn't have to be stressful! As a student, you've got some great advantages. 💰\n\nStudent tax benefits:\n- Education credits (American Opportunity Credit is HUGE)\n- Student loan interest deduction\n- Possible state tax benefits\n\nPro tips:\n- Keep all education-related receipts\n- File even if you didn't make much money\n- Use free tax software (many are free for students)\n- Ask if you can still be claimed as a dependent\n\nTaxes might actually PUT money in your pocket as a student!"
  ]
};

const professionalResponses = {
  savings: [
    "Optimizing your savings strategy requires a comprehensive approach aligned with your financial objectives. Based on current market conditions, I recommend implementing a tiered savings structure:\n\n1. High-yield savings account for emergency fund (6 months expenses)\n2. Money market account for short-term goals (1-3 years)\n3. CD laddering for medium-term objectives\n\nConsider maximizing tax-advantaged accounts first: 401(k) up to employer match, then Roth IRA contribution limits. Your current savings rate should target 20-25% of gross income for optimal wealth accumulation.",
    "Your savings optimization should follow the established hierarchy of financial priorities. Emergency fund establishment takes precedence, followed by retirement account maximization.\n\nRecommended allocation strategy:\n- 6-month emergency fund in high-yield savings (currently 4.5-5% APY)\n- Max out 401(k) employer match (immediate 100% return)\n- Roth IRA contribution ($6,500 annual limit)\n- Additional savings in taxable investment accounts\n\nConsider implementing automated transfers to ensure consistent savings discipline and dollar-cost averaging benefits."
  ],
  investments: [
    "Your investment strategy should align with your risk tolerance, time horizon, and financial goals. For a diversified professional portfolio, consider:\n\n**Core Holdings (70-80%):**\n- Total Stock Market Index (VTI) - 60%\n- International Developed Markets (VTIAX) - 20%\n- Bonds/Fixed Income (BND) - 20%\n\n**Satellite Holdings (20-30%):**\n- Emerging Markets\n- REITs\n- Sector-specific ETFs\n\nRebalance quarterly and maintain your target allocation. Tax-loss harvesting in taxable accounts can improve after-tax returns significantly.",
    "Portfolio optimization requires strategic asset allocation based on modern portfolio theory. Consider implementing a three-fund portfolio as your foundation:\n\n1. US Total Stock Market (60-70%)\n2. International Stock Index (20-30%)\n3. Bond Index (10-20%)\n\nFor tax efficiency:\n- Hold tax-inefficient investments in tax-advantaged accounts\n- Utilize tax-loss harvesting in taxable accounts\n- Consider municipal bonds if in high tax bracket\n\nRegular rebalancing maintains your risk profile while capitalizing on market volatility through systematic buying low and selling high."
  ],
  taxes: [
    "Tax optimization strategies for professionals should focus on maximizing deductions and utilizing tax-advantaged accounts effectively.\n\n**Key Strategies:**\n- Max out 401(k) contributions ($22,500 + $7,500 catch-up if 50+)\n- Strategic Roth conversions during lower income years\n- Tax-loss harvesting for investment portfolios\n- HSA triple tax advantage utilization\n- Business expense optimization if self-employed\n\nConsider working with a CPA for complex situations involving multiple income sources, stock options, or significant investment portfolios. Proper planning can save thousands annually.",
    "Professional tax planning extends beyond basic filing to strategic wealth preservation. Focus on these advanced strategies:\n\n**Income Optimization:**\n- Defer compensation when beneficial\n- Maximize pre-tax retirement contributions\n- Consider backdoor Roth IRA conversions\n- Strategic timing of stock option exercises\n\n**Deduction Strategies:**\n- Bundle charitable contributions\n- Optimize state and local tax planning\n- Professional development expense tracking\n- Home office deductions if applicable\n\nImplementing a tax-aware investment approach can significantly improve your after-tax returns over time."
  ],
  budgeting: [
    "Professional budgeting should emphasize strategic financial allocation rather than restrictive spending limits. Implement the 50/30/20 framework as a baseline, then optimize based on your specific goals:\n\n**Allocation Strategy:**\n- 50% Fixed expenses (housing, utilities, insurance)\n- 30% Variable expenses (dining, entertainment, shopping)\n- 20% Savings and investments\n\n**Advanced Considerations:**\n- Separate business and personal expenses\n- Plan for irregular income fluctuations\n- Factor in annual expenses (vacations, professional development)\n- Implement zero-based budgeting for expense optimization",
    "Effective professional budgeting requires both tactical expense management and strategic financial planning integration.\n\n**Budget Framework:**\n- Track and categorize all expenses monthly\n- Automate fixed savings and investment contributions\n- Review and adjust quarterly based on income changes\n- Maintain separate emergency fund and opportunity fund\n\n**Optimization Techniques:**\n- Negotiate recurring services annually\n- Maximize employer benefits utilization\n- Plan tax-deductible professional expenses\n- Implement value-based spending decisions\n\nYour budget should serve your long-term financial objectives while maintaining lifestyle quality."
  ]
};

export async function generateAIResponse(input: string, persona: UserPersona): Promise<AIResponse> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const lowercaseInput = input.toLowerCase();
  let category: MessageCategory = 'general';
  let responses: string[] = [];

  // Determine category and get appropriate responses
  if (lowercaseInput.includes('save') || lowercaseInput.includes('saving') || lowercaseInput.includes('emergency')) {
    category = 'savings';
    responses = persona === 'student' ? studentResponses.savings : professionalResponses.savings;
  } else if (lowercaseInput.includes('budget') || lowercaseInput.includes('expense') || lowercaseInput.includes('spend')) {
    category = 'budgeting';
    responses = persona === 'student' ? studentResponses.budgeting : professionalResponses.budgeting;
  } else if (lowercaseInput.includes('invest') || lowercaseInput.includes('stock') || lowercaseInput.includes('portfolio')) {
    category = 'investments';
    responses = persona === 'student' ? studentResponses.investments : professionalResponses.investments;
  } else if (lowercaseInput.includes('tax') || lowercaseInput.includes('ira') || lowercaseInput.includes('401')) {
    category = 'taxes';
    responses = persona === 'student' ? studentResponses.taxes : professionalResponses.taxes;
  } else {
    // General responses
    if (persona === 'student') {
      responses = [
        "I'm here to help with all your money questions! Whether it's about saving, budgeting, paying off loans, or just understanding finance basics - I've got you covered. What specific area would you like to explore? 💡",
        "No worries, I understand money stuff can feel overwhelming sometimes. But you're asking the right questions! What's your biggest financial concern right now? Is it saving money, managing expenses, or something else entirely? Let's tackle it together! 🤝"
      ];
    } else {
      responses = [
        "I'm here to provide comprehensive financial guidance tailored to your professional needs. Whether you're looking to optimize your investment strategy, plan for retirement, or navigate complex tax situations, I can help you make informed decisions. What specific area would you like to explore?",
        "As a financial planning assistant, I can help you analyze various aspects of your financial portfolio. From investment allocation strategies to tax optimization and retirement planning, I'm equipped to provide detailed guidance. What financial topic would you like to discuss today?"
      ];
    }
  }

  const randomResponse = responses[Math.floor(Math.random() * responses.length)];

  return {
    content: randomResponse,
    category
  };
}