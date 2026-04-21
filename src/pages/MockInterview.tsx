import React, { useState } from 'react';
import { MessageSquare, Loading, CheckCircle, Play, Pause, RefreshCw } from 'lucide-react';

const MockInterview: React.FC = () => {
  const [industry, setIndustry] = useState('');
  const [position, setPosition] = useState('');
  const [isSettingUp, setIsSettingUp] = useState(true);
  const [isInterviewing, setIsInterviewing] = useState(false);
  const [isGeneratingFeedback, setIsGeneratingFeedback] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{
    overallScore: number;
    questionFeedbacks: Array<{
      question: string;
      answer: string;
      highlights: string[];
      issues: string[];
      suggestions: string;
      referenceAnswer: string;
    }>;
    expressionSuggestions: string[];
    preparationFocus: string[];
  } | null>(null);

  const interviewSteps = [
    { type: 'self-introduction', question: '请做一个1分钟的自我介绍' },
    { type: 'behavioral', question: '请描述一个你在团队中遇到的挑战，以及你是如何解决的' },
    { type: 'behavioral', question: '请分享一个你成功完成的项目经历，重点说明你的角色和贡献' },
    { type: 'professional', question: '请解释一下你对这个岗位的理解' },
    { type: 'professional', question: '你认为这个行业的发展趋势是什么' },
    { type: 'scenario', question: '如果你的项目进度延迟，你会如何处理' },
    { type: '反问', question: '你有什么问题要问我的吗' },
  ];

  const handleStartInterview = () => {
    if (!industry || !position) {
      alert('请选择目标行业和岗位');
      return;
    }
    setIsSettingUp(false);
    setIsInterviewing(true);
    setCurrentStep(0);
    setUserAnswers([]);
    setFeedback(null);
  };

  const handleSubmitAnswer = (answer: string) => {
    setUserAnswers([...userAnswers, answer]);
    if (currentStep < interviewSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // 面试结束，生成反馈
      handleGenerateFeedback();
    }
  };

  const handleGenerateFeedback = () => {
    setIsInterviewing(false);
    setIsGeneratingFeedback(true);

    // 模拟API调用延迟
    setTimeout(() => {
      // 模拟反馈结果
      const mockFeedback = {
        overallScore: 8.5,
        questionFeedbacks: interviewSteps.map((step, index) => ({
          question: step.question,
          answer: userAnswers[index] || '',
          highlights: ['回答结构清晰', '举例恰当', '表达流畅'],
          issues: ['部分内容可以更具体', '缺乏数据支持'],
          suggestions: '建议在回答中加入更多具体的数据和案例，增强说服力',
          referenceAnswer: '参考回答：...',
        })),
        expressionSuggestions: [
          '保持眼神交流',
          '适当使用肢体语言',
          '控制语速，避免过快',
          '注意语气语调的变化',
        ],
        preparationFocus: [
          '深入了解目标公司的业务和文化',
          '准备更多与岗位相关的案例',
          '练习常见面试问题的回答',
          '了解行业最新动态',
        ],
      };

      setFeedback(mockFeedback);
      setIsGeneratingFeedback(false);
    }, 2000);
  };

  const handleRestart = () => {
    setIsSettingUp(true);
    setIndustry('');
    setPosition('');
    setCurrentStep(0);
    setUserAnswers([]);
    setFeedback(null);
  };

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">模拟面试</h1>

        {/* 面试设置 */}
        {isSettingUp && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">面试设置</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 mb-2">目标行业</label>
                <input
                  type="text"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  placeholder="如：互联网、金融"
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">目标岗位</label>
                <input
                  type="text"
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  placeholder="如：产品经理、数据分析师"
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="mt-6">
              <button
                onClick={handleStartInterview}
                className="bg-blue-600 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <Play size={18} />
                <span>开始面试</span>
              </button>
            </div>
          </div>
        )}

        {/* 面试流程 */}
        {isInterviewing && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">模拟面试</h2>
              <div className="text-sm text-gray-500">
                第 {currentStep + 1} 步，共 {interviewSteps.length} 步
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-medium mb-4">{interviewSteps[currentStep].question}</h3>
              <textarea
                placeholder="请输入你的回答..."
                className="w-full p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={6}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && e.shiftKey) {
                    // 处理Shift+Enter换行
                  } else if (e.key === 'Enter') {
                    e.preventDefault();
                    const textarea = e.target as HTMLTextAreaElement;
                    handleSubmitAnswer(textarea.value);
                    textarea.value = '';
                  }
                }}
              />
            </div>
            
            <div className="flex justify-between">
              <button
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                disabled={currentStep === 0}
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md font-medium hover:bg-gray-300 transition-colors disabled:opacity-50"
              >
                上一步
              </button>
              <button
                onClick={() => {
                  const textarea = document.querySelector('textarea') as HTMLTextAreaElement;
                  if (textarea) {
                    handleSubmitAnswer(textarea.value);
                    textarea.value = '';
                  }
                }}
                className="bg-blue-600 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors"
              >
                {currentStep === interviewSteps.length - 1 ? '完成面试' : '下一步'}
              </button>
            </div>
          </div>
        )}

        {/* 生成反馈 */}
        {isGeneratingFeedback && (
          <div className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center justify-center h-64">
            <Loading size={48} className="animate-spin text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">正在生成反馈报告...</h3>
            <p className="text-gray-600">请稍候，我们正在分析你的面试表现</p>
          </div>
        )}

        {/* 反馈报告 */}
        {feedback && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center mb-6">
                <CheckCircle size={24} className="text-green-500 mr-2" />
                <h2 className="text-xl font-semibold">面试反馈报告</h2>
              </div>

              {/* 整体评分 */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-medium text-gray-800">整体评分</h3>
                  <span className="font-semibold text-blue-600 text-xl">{feedback.overallScore}/10</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-blue-600 h-3 rounded-full"
                    style={{ width: `${feedback.overallScore * 10}%` }}
                  ></div>
                </div>
              </div>

              {/* 逐题点评 */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4 text-gray-800">逐题点评</h3>
                <div className="space-y-6">
                  {feedback.questionFeedbacks.map((item, index) => (
                    <div key={index} className="border-b border-gray-200 pb-4">
                      <h4 className="font-medium text-gray-800 mb-2">问题 {index + 1}：{item.question}</h4>
                      <div className="mb-3">
                        <h5 className="text-sm font-medium text-gray-700 mb-1">你的回答</h5>
                        <p className="text-gray-600 text-sm">{item.answer || '未回答'}</p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                        <div>
                          <h5 className="text-sm font-medium text-green-600 mb-1">亮点</h5>
                          <ul className="list-disc pl-5 space-y-1 text-gray-600 text-sm">
                            {item.highlights.map((highlight, i) => (
                              <li key={i}>{highlight}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h5 className="text-sm font-medium text-red-600 mb-1">问题</h5>
                          <ul className="list-disc pl-5 space-y-1 text-gray-600 text-sm">
                            {item.issues.map((issue, i) => (
                              <li key={i}>{issue}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="mb-2">
                        <h5 className="text-sm font-medium text-gray-700 mb-1">优化建议</h5>
                        <p className="text-gray-600 text-sm">{item.suggestions}</p>
                      </div>
                      <div>
                        <h5 className="text-sm font-medium text-gray-700 mb-1">参考回答</h5>
                        <p className="text-gray-600 text-sm italic">{item.referenceAnswer}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 表达优化建议 */}
              <div className="mb-6">
                <h3 className="text-lg font-medium mb-3 text-gray-800">表达优化建议</h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                  {feedback.expressionSuggestions.map((suggestion, index) => (
                    <li key={index}>{suggestion}</li>
                  ))}
                </ul>
              </div>

              {/* 后续备战重点 */}
              <div className="mb-6">
                <h3 className="text-lg font-medium mb-3 text-gray-800">后续备战重点</h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                  {feedback.preparationFocus.map((focus, index) => (
                    <li key={index}>{focus}</li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-center">
                <button
                  onClick={handleRestart}
                  className="bg-blue-600 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
                >
                  <RefreshCw size={18} />
                  <span>重新开始</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MockInterview;