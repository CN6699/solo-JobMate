import React, { useState } from 'react';
import { Edit, Loading, CheckCircle } from 'lucide-react';

const ResumeOptimization: React.FC = () => {
  const [resumeContent, setResumeContent] = useState('');
  const [targetPosition, setTargetPosition] = useState('');
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationResult, setOptimizationResult] = useState<{
    score: number;
    originalContent: string;
    optimizedContent: string;
    improvements: string[];
    tips: string[];
  } | null>(null);

  const handleOptimize = async () => {
    if (!resumeContent.trim() || !targetPosition.trim()) {
      alert('请输入简历内容和目标岗位');
      return;
    }

    setIsOptimizing(true);

    // 模拟API调用延迟
    setTimeout(() => {
      // 模拟优化结果
      const mockResult = {
        score: 8.2,
        originalContent: resumeContent,
        optimizedContent: `# 个人简历\n\n## 基本信息\n姓名：张三\n专业：市场营销\n学历：本科\n\n## 实习经历\n### 某知名互联网公司 - 市场实习生（2023.07-2023.09）\n- 参与制定并执行社交媒体营销计划，通过优化内容策略，使官方微信公众号粉丝增长20%，互动率提升15%\n- 协助策划线上活动，累计参与人数超过5000人，活动转化率达到8%\n- 负责市场数据收集与分析，撰写每周市场报告，为团队决策提供数据支持\n\n## 校园经历\n### 学生会 - 外联部部长（2022.09-2023.06）\n- 组织策划3次大型校园活动，总参与人数超过3000人，为学生会筹集赞助资金5万元\n- 建立并维护与20+家企业的合作关系，开拓了新的赞助渠道\n- 带领10人团队，制定部门工作计划，提升团队执行力和协作能力\n\n## 技能\n- 熟练使用Office办公软件，精通Excel数据处理和PPT制作\n- 具备良好的沟通能力和团队协作精神\n- 英语四级，能够流畅阅读英文资料`,
        improvements: [
          '使用STAR法则优化实习经历描述，突出具体成果和量化数据',
          '调整内容结构，使简历更加清晰易读',
          '增加关键技能关键词，提高简历筛选通过率',
          '优化语言表达，使内容更加专业和简洁',
        ],
        tips: [
          '针对目标岗位定制简历内容，突出与岗位相关的技能和经验',
          '使用量化数据展示成果，增强简历说服力',
          '保持简历页面整洁，控制在1-2页以内',
          '检查语法和拼写错误，确保简历专业度',
        ],
      };

      setOptimizationResult(mockResult);
      setIsOptimizing(false);
    }, 2000);
  };

  const handleReset = () => {
    setResumeContent('');
    setTargetPosition('');
    setOptimizationResult(null);
  };

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">简历优化</h1>

        {/* 简历输入区域 */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">输入简历内容</h2>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">目标岗位</label>
            <input
              type="text"
              value={targetPosition}
              onChange={(e) => setTargetPosition(e.target.value)}
              placeholder="如：市场营销专员、产品经理"
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">简历内容</label>
            <textarea
              value={resumeContent}
              onChange={(e) => setResumeContent(e.target.value)}
              placeholder="请粘贴你的简历内容..."
              className="w-full p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={15}
            />
          </div>
          <div className="flex space-x-4">
            <button
              onClick={handleOptimize}
              disabled={isOptimizing}
              className="bg-blue-600 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              {isOptimizing ? (
                <>
                  <Loading size={18} className="animate-spin" />
                  <span>优化中...</span>
                </>
              ) : (
                <>
                  <Edit size={18} />
                  <span>开始优化</span>
                </>
              )}
            </button>
            <button
              onClick={handleReset}
              className="bg-gray-200 text-gray-700 px-6 py-2 rounded-md font-medium hover:bg-gray-300 transition-colors"
            >
              重置
            </button>
          </div>
        </div>

        {/* 优化结果展示 */}
        {optimizationResult && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center mb-6">
                <CheckCircle size={24} className="text-green-500 mr-2" />
                <h2 className="text-xl font-semibold">优化结果</h2>
              </div>

              {/* 匹配度评分 */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-medium text-gray-800">简历匹配度评分</h3>
                  <span className="font-semibold text-blue-600 text-xl">{optimizationResult.score}/10</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-blue-600 h-3 rounded-full"
                    style={{ width: `${optimizationResult.score * 10}%` }}
                  ></div>
                </div>
              </div>

              {/* 优化前后对比 */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4 text-gray-800">优化前后对比</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">优化前</h4>
                    <div className="bg-gray-50 p-4 rounded-md border border-gray-200 h-64 overflow-y-auto">
                      <pre className="text-gray-600 whitespace-pre-wrap">{optimizationResult.originalContent}</pre>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">优化后</h4>
                    <div className="bg-blue-50 p-4 rounded-md border border-blue-200 h-64 overflow-y-auto">
                      <pre className="text-gray-600 whitespace-pre-wrap">{optimizationResult.optimizedContent}</pre>
                    </div>
                  </div>
                </div>
              </div>

              {/* 优化改进点 */}
              <div className="mb-6">
                <h3 className="text-lg font-medium mb-3 text-gray-800">优化改进点</h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                  {optimizationResult.improvements.map((improvement, index) => (
                    <li key={index}>{improvement}</li>
                  ))}
                </ul>
              </div>

              {/* 通过率提升技巧 */}
              <div>
                <h3 className="text-lg font-medium mb-3 text-gray-800">通过率提升技巧</h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                  {optimizationResult.tips.map((tip, index) => (
                    <li key={index}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeOptimization;