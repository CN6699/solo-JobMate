import React, { useState } from 'react';
import { FileText, Loading, CheckCircle } from 'lucide-react';

const JDAnalysis: React.FC = () => {
  const [jdContent, setJdContent] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<{
    jobDescription: string;
    realWorkContent: string[];
    coreRequirements: {
      hardSkills: string[];
      softSkills: string[];
    };
    hiddenRequirements: string[];
    matchScore: number;
    strengths: string[];
    weaknesses: string[];
    improvementSuggestions: string[];
  } | null>(null);

  const handleAnalyze = async () => {
    if (!jdContent.trim()) {
      alert('请输入招聘JD内容');
      return;
    }

    setIsAnalyzing(true);

    // 模拟API调用延迟
    setTimeout(() => {
      // 模拟分析结果
      const mockResult = {
        jobDescription: '这个岗位主要负责产品的市场推广和用户增长，需要制定营销策略并执行。',
        realWorkContent: [
          '制定产品推广策略和计划',
          '执行线上线下营销活动',
          '分析用户数据和市场趋势',
          '与跨部门协作推进项目',
          '监控营销效果并优化',
        ],
        coreRequirements: {
          hardSkills: ['市场营销相关专业', '数据分析能力', '营销工具使用'],
          softSkills: ['沟通能力', '团队协作', '创新思维'],
        },
        hiddenRequirements: [
          '有相关行业经验优先',
          '能够承受一定的工作压力',
          '具有良好的学习能力',
        ],
        matchScore: 7.5,
        strengths: ['相关专业背景', '沟通能力强'],
        weaknesses: ['缺乏相关工作经验', '数据分析能力需要提升'],
        improvementSuggestions: [
          '参加相关实习或项目积累经验',
          '学习数据分析工具如Excel、SQL等',
          '关注行业动态和营销趋势',
        ],
      };

      setAnalysisResult(mockResult);
      setIsAnalyzing(false);
    }, 2000);
  };

  const handleReset = () => {
    setJdContent('');
    setAnalysisResult(null);
  };

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">岗位JD解读</h1>

        {/* JD输入区域 */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">输入招聘JD内容</h2>
          <div className="mb-4">
            <textarea
              value={jdContent}
              onChange={(e) => setJdContent(e.target.value)}
              placeholder="请粘贴招聘JD内容..."
              className="w-full p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={10}
            />
          </div>
          <div className="flex space-x-4">
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="bg-blue-600 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              {isAnalyzing ? (
                <>
                  <Loading size={18} className="animate-spin" />
                  <span>分析中...</span>
                </>
              ) : (
                <>
                  <FileText size={18} />
                  <span>开始分析</span>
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

        {/* 分析结果展示 */}
        {analysisResult && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center mb-4">
                <CheckCircle size={24} className="text-green-500 mr-2" />
                <h2 className="text-xl font-semibold">分析结果</h2>
              </div>

              {/* 岗位大白话解读 */}
              <div className="mb-6">
                <h3 className="text-lg font-medium mb-2 text-gray-800">岗位大白话解读</h3>
                <p className="text-gray-600">{analysisResult.jobDescription}</p>
              </div>

              {/* 真实工作内容 */}
              <div className="mb-6">
                <h3 className="text-lg font-medium mb-2 text-gray-800">真实工作内容</h3>
                <ul className="list-disc pl-5 space-y-1 text-gray-600">
                  {analysisResult.realWorkContent.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* 核心能力要求 */}
              <div className="mb-6">
                <h3 className="text-lg font-medium mb-2 text-gray-800">核心能力要求</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">硬性门槛</h4>
                    <ul className="list-disc pl-5 space-y-1 text-gray-600">
                      {analysisResult.coreRequirements.hardSkills.map((skill, index) => (
                        <li key={index}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">软性能力</h4>
                    <ul className="list-disc pl-5 space-y-1 text-gray-600">
                      {analysisResult.coreRequirements.softSkills.map((skill, index) => (
                        <li key={index}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* 隐性招聘门槛 */}
              <div className="mb-6">
                <h3 className="text-lg font-medium mb-2 text-gray-800">隐性招聘门槛</h3>
                <ul className="list-disc pl-5 space-y-1 text-gray-600">
                  {analysisResult.hiddenRequirements.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* 个人匹配度评估 */}
              <div>
                <h3 className="text-lg font-medium mb-2 text-gray-800">个人匹配度评估</h3>
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gray-700">匹配度得分</span>
                    <span className="font-semibold text-blue-600">{analysisResult.matchScore}/10</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${analysisResult.matchScore * 10}%` }}
                    ></div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">优势</h4>
                    <ul className="list-disc pl-5 space-y-1 text-gray-600">
                      {analysisResult.strengths.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">短板</h4>
                    <ul className="list-disc pl-5 space-y-1 text-gray-600">
                      {analysisResult.weaknesses.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-4">
                  <h4 className="font-medium text-gray-700 mb-2">改进建议</h4>
                  <ul className="list-disc pl-5 space-y-1 text-gray-600">
                    {analysisResult.improvementSuggestions.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JDAnalysis;