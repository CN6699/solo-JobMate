import React, { useState } from 'react';
import { HelpCircle, Loading, Send } from 'lucide-react';

const QnA: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [chatHistory, setChatHistory] = useState<Array<{
    type: 'user' | 'ai';
    content: string;
  }>>([]);

  const handleSendQuestion = async () => {
    if (!question.trim()) {
      return;
    }

    // 添加用户问题到聊天历史
    setChatHistory([...chatHistory, { type: 'user', content: question }]);
    setQuestion('');
    setIsGenerating(true);

    // 模拟API调用延迟
    setTimeout(() => {
      // 模拟AI回答
      let answer = '';
      if (question.includes('简历')) {
        answer = '简历撰写建议：\n1. 使用STAR法则（情境、任务、行动、结果）描述经历\n2. 突出量化成果，如"提升了20%的用户转化率"\n3. 针对目标岗位定制内容，匹配关键词\n4. 保持简历简洁，控制在1-2页\n5. 使用专业、简洁的语言，避免口语化表达';
      } else if (question.includes('面试')) {
        answer = '面试准备建议：\n1. 研究目标公司和岗位，了解业务和文化\n2. 准备常见面试问题的回答，包括自我介绍、行为问题、专业问题\n3. 练习模拟面试，提高表达流畅度\n4. 准备3-5个针对公司的问题，展示你的兴趣和思考\n5. 注意仪表和肢体语言，保持自信和专业';
      } else if (question.includes(' offer')) {
        answer = 'Offer选择建议：\n1. 考虑职业发展空间和学习机会\n2. 评估公司文化和团队氛围\n3. 分析薪资福利结构，包括基本工资、奖金、福利等\n4. 了解工作内容和职责是否符合个人兴趣和能力\n5. 考虑工作地点和工作生活平衡\n6. 与家人和 mentors 讨论，获取不同视角';
      } else {
        answer = '感谢你的问题！针对求职过程中的疑问，建议你：\n1. 明确自己的职业目标和优势\n2. 提前了解目标行业和岗位的要求\n3. 积极 networking，建立职业人脉\n4. 持续学习和提升相关技能\n5. 保持积极的心态，相信自己的能力\n\n如果你有更具体的问题，欢迎随时咨询！';
      }

      // 添加AI回答到聊天历史
      setChatHistory([...chatHistory, { type: 'user', content: question }, { type: 'ai', content: answer }]);
      setIsGenerating(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendQuestion();
    }
  };

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">求职答疑</h1>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">有什么可以帮助你的？</h2>
          
          {/* 聊天历史 */}
          <div className="mb-4 h-96 overflow-y-auto border border-gray-200 rounded-md p-4">
            {chatHistory.length === 0 ? (
              <div className="text-center text-gray-500 py-8">
                <HelpCircle size={48} className="mx-auto mb-2" />
                <p>输入你的求职问题，我们会为你提供专业解答</p>
              </div>
            ) : (
              chatHistory.map((message, index) => (
                <div key={index} className={`mb-4 ${message.type === 'user' ? 'text-right' : 'text-left'}`}>
                  <div className={`inline-block max-w-[80%] p-3 rounded-lg ${message.type === 'user' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                    <p className="whitespace-pre-wrap">{message.content}</p>
                  </div>
                </div>
              ))
            )}
            
            {/* 加载中状态 */}
            {isGenerating && (
              <div className="text-left mb-4">
                <div className="inline-block max-w-[80%] p-3 rounded-lg bg-gray-100 text-gray-800">
                  <div className="flex items-center">
                    <Loading size={16} className="animate-spin mr-2" />
                    <span>正在思考...</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 问题输入 */}
          <div className="flex space-x-2">
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="输入你的求职问题..."
              className="flex-1 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
            />
            <button
              onClick={handleSendQuestion}
              disabled={isGenerating || !question.trim()}
              className="bg-blue-600 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2 disabled:opacity-50"
            >
              {isGenerating ? (
                <Loading size={18} className="animate-spin" />
              ) : (
                <Send size={18} />
              )}
              <span>{isGenerating ? '思考中' : '发送'}</span>
            </button>
          </div>

          {/* 常见问题 */}
          <div className="mt-6">
            <h3 className="text-lg font-medium mb-3 text-gray-800">常见问题</h3>
            <div className="flex flex-wrap gap-2">
              {[
                '如何撰写一份优秀的简历？',
                '面试中如何回答行为问题？',
                '如何选择offer？',
                '如何准备技术面试？',
                '如何提升求职竞争力？',
                '如何应对面试中的压力？',
              ].map((faq, index) => (
                <button
                  key={index}
                  onClick={() => setQuestion(faq)}
                  className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-200 transition-colors"
                >
                  {faq}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QnA;