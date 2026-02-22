import React, { useState, useRef } from 'react';
import { Camera, Download, Upload, Layout, Type, MapPin, Coffee, Info, Trash2, Plane, Plus, X, Minus } from 'lucide-react';
import html2canvas from 'html2canvas';

// Fixed Data Schemas
const SECTIONS = [
  {
    id: 'features',
    title: '상품특징',
    icon: <Info className="w-5 h-5" />,
    fields: [
      { key: 'priceRange', label: '상품가격대', placeholder: '예: 100~150만원대' },
      { key: 'type', label: '상품형태', placeholder: '예: 다색골프' },
      { key: 'eventType', label: '단독행사', placeholder: '예: 단독행사' },
      { key: 'rounds', label: '라운드 횟수', placeholder: '예: 18홀 3회' },
      { key: 'guide', label: '가이드', placeholder: '예: 한국인 가이드' },
      { key: 'minPax', label: '출발인원', placeholder: '예: 2인 이상 출발' },
      { key: 'highlight', label: '강조문구', placeholder: '예: 강력 추천!' },
    ]
  },
  {
    id: 'flight',
    title: '항공정보',
    icon: <Plane className="w-5 h-5" />,
    fields: [
      { key: 'airline', label: '항공사', placeholder: '예: 대한항공' },
      { key: 'baggage', label: '수화물', placeholder: '예: 23kg' },
      { key: 'class', label: '클래스', placeholder: '예: 이코노미' },
      { key: 'highlight', label: '강조문구', placeholder: '예: 직항 비행기' },
    ]
  },
  {
    id: 'golf',
    title: '골프장정보',
    icon: <Layout className="w-5 h-5" />,
    fields: [
      { key: 'nameKr', label: '한글명', placeholder: '예: 방콕 골프 클럽' },
      { key: 'nameEn', label: '영문명', placeholder: '예: BANGKOK GOLF CLUB' },
      { key: 'type', label: '형태', placeholder: '예: 산악형' },
      { key: 'cartEntry', label: '카트진입여부', placeholder: '예: 카트 페어웨이 진입가능' },
      { key: 'specs', label: '규모 (H/P/Y)', placeholder: '예: 18H / 72P / 7000Y' },
      { key: 'otherCourses', label: '이외의 골프장', placeholder: '추가 골프장 정보' },
      { key: 'highlight', label: '강조문구', placeholder: '예: 명문 골프장' },
    ]
  },
  {
    id: 'hotel',
    title: '숙소정보',
    icon: <MapPin className="w-5 h-5" />,
    fields: [
      { key: 'nameKr', label: '한글명', placeholder: '예: 메리어트 호텔' },
      { key: 'nameEn', label: '영문명', placeholder: '예: Marriott Hotel' },
      { key: 'type', label: '등급/형태', placeholder: '예: 5성급 / 디럭스룸' },
      { key: 'location', label: '위치', placeholder: '예: 시내 중심가' },
      { key: 'highlight', label: '강조문구', placeholder: '예: 럭셔리 숙박' },
    ]
  },
  {
    id: 'other',
    title: '기타정보',
    icon: <Coffee className="w-5 h-5" />,
    fields: [
      { key: 'meeting', label: '미팅/샌딩', placeholder: '예: 단체/단독' },
      { key: 'cart', label: '카트', placeholder: '예: 2인 1카트' },
      { key: 'caddie', label: '캐디', placeholder: '예: 2인 1캐디' },
      { key: 'meals', label: '식사', placeholder: '예: 조식/석식 포함' },
      { key: 'highlight', label: '강조문구', placeholder: '예: 올인클루시브' },
    ]
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState(0);

  // Standard Sections Data
  const [data, setData] = useState({
    features: { priceRange: '', type: '', eventType: '', rounds: '', guide: '', minPax: '', highlight: '', image: null },
    flight: { airline: '', baggage: '', class: '', highlight: '', image: null },
    golf: { nameKr: '', nameEn: '', type: '', cartEntry: '', specs: '', otherCourses: '', highlight: '', image: null },
    hotel: { nameKr: '', nameEn: '', type: '', location: '', highlight: '', image: null },
    other: { meeting: '', cart: '', caddie: '', meals: '', highlight: '', image: null },
  });

  // Custom Sections State
  const [customSections, setCustomSections] = useState([]);

  const previewRef = useRef(null);

  // --- Helpers for Standard Sections ---
  const handleInputChange = (sectionId, key, value) => {
    setData(prev => ({
      ...prev,
      [sectionId]: { ...prev[sectionId], [key]: value }
    }));
  };

  const handleImageUpload = (sectionId, e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setData(prev => ({
          ...prev,
          [sectionId]: { ...prev[sectionId], image: reader.result }
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = (sectionId) => {
    setData(prev => ({
      ...prev,
      [sectionId]: { ...prev[sectionId], image: null }
    }));
  };

  // --- Helpers for Custom Sections ---
  const addCustomSection = () => {
    const newSection = {
      id: `custom-${customSections.length + 1}`,
      title: '새 항목',
      items: [{ label: '', value: '' }],
      image: null
    };
    const updatedSections = [...customSections, newSection];
    setCustomSections(updatedSections);
    // Switch to the newly created tab (Standard sections length + index of new section)
    setActiveTab(SECTIONS.length + updatedSections.length - 1);
  };

  const removeCustomSection = (index) => {
    const newSections = customSections.filter((_, i) => i !== index);
    setCustomSections(newSections);
    // Adjust active tab if necessary
    if (activeTab >= SECTIONS.length + index) {
      setActiveTab(Math.max(0, activeTab - 1));
    }
  };

  const updateCustomSectionTitle = (index, newTitle) => {
    const newSections = [...customSections];
    newSections[index].title = newTitle;
    setCustomSections(newSections);
  };

  const updateCustomSectionItem = (sectionIndex, itemIndex, key, value) => {
    const newSections = [...customSections];
    newSections[sectionIndex].items[itemIndex][key] = value;
    setCustomSections(newSections);
  };

  const addCustomSectionItem = (sectionIndex) => {
    const newSections = [...customSections];
    newSections[sectionIndex].items.push({ label: '', value: '' });
    setCustomSections(newSections);
  };

  const removeCustomSectionItem = (sectionIndex, itemIndex) => {
    const newSections = [...customSections];
    newSections[sectionIndex].items = newSections[sectionIndex].items.filter((_, i) => i !== itemIndex);
    setCustomSections(newSections);
  };

  const handleCustomImageUpload = (sectionIndex, e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newSections = [...customSections];
        newSections[sectionIndex].image = reader.result;
        setCustomSections(newSections);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveCustomImage = (sectionIndex) => {
    const newSections = [...customSections];
    newSections[sectionIndex].image = null;
    setCustomSections(newSections);
  };


  const handleDownload = async () => {
    if (previewRef.current) {
      try {
        const canvas = await html2canvas(previewRef.current, {
          useCORS: true,
          scale: 2,
        });
        const link = document.createElement('a');
        link.download = 'golf-product-page.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
      } catch (err) {
        console.error('Export failed:', err);
        alert('이미지 저장 중 오류가 발생했습니다.');
      }
    }
  };

  // Combine fixed and custom sections for Tabs
  const allSections = [
    ...SECTIONS.map(s => ({ ...s, isCustom: false })),
    ...customSections.map((s, i) => ({
      ...s,
      isCustom: true,
      icon: <Type className="w-5 h-5" />,
      customIndex: i
    }))
  ];

  // Safety check for CurrentSection
  const CurrentSection = allSections[activeTab] || allSections[0];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row text-slate-800">

      {/* Sidebar / Controls */}
      <div className="w-full md:w-[500px] bg-white shadow-xl z-20 flex flex-col h-screen overflow-y-auto border-r border-slate-200">
        <div className="p-6 bg-slate-900 text-white">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Camera className="w-6 h-6 text-emerald-400" />
            골프상품 이미지일정표
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            항목을 자유롭게 추가하여 이미지를 완성하세요.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap border-b border-slate-200">
          {allSections.map((section, idx) => (
            <button
              key={`${section.id}-${idx}`}
              onClick={() => setActiveTab(idx)}
              className={`px-4 py-3 text-sm font-medium flex justify-center items-center gap-1 transition-colors min-w-[80px]
                ${activeTab === idx ? 'text-emerald-600 border-b-2 border-emerald-600 bg-emerald-50' : 'text-slate-500 hover:text-slate-700'}
              `}
            >
              {section.icon}
              <span className="hidden sm:inline truncate max-w-[80px]">{section.title}</span>
            </button>
          ))}
          <button
            onClick={addCustomSection}
            className="px-4 py-3 text-sm font-medium flex justify-center items-center gap-1 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
            title="대항목 추가"
          >
            <Plus className="w-5 h-5" />
            <span className="hidden sm:inline">추가</span>
          </button>
        </div>

        {/* Form Inputs */}
        <div className="p-6 flex-1 space-y-6">
          <div className="flex justify-between items-center border-l-4 border-emerald-500 pl-3">
            {CurrentSection.isCustom ? (
              <input
                type="text"
                value={CurrentSection.title}
                onChange={(e) => updateCustomSectionTitle(CurrentSection.customIndex, e.target.value)}
                className="font-bold text-lg text-slate-800 bg-transparent border-b border-dashed border-slate-300 focus:border-emerald-500 outline-none w-full mr-2"
              />
            ) : (
              <h2 className="text-lg font-bold text-slate-800">
                {CurrentSection.title} 입력
              </h2>
            )}

            {CurrentSection.isCustom && (
              <button
                onClick={() => removeCustomSection(CurrentSection.customIndex)}
                className="text-red-500 hover:bg-red-50 p-1.5 rounded-full transition-colors"
                title="이 섹션 삭제"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Image Upload */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-600">배경 이미지</label>
            <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:border-emerald-400 transition-colors cursor-pointer bg-slate-50 relative group">
              <input
                type="file"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                accept="image/*"
                onChange={(e) => CurrentSection.isCustom ? handleCustomImageUpload(CurrentSection.customIndex, e) : handleImageUpload(CurrentSection.id, e)}
              />
              {/* Image Preview Logic */}
              {(CurrentSection.isCustom ? customSections[CurrentSection.customIndex].image : data[CurrentSection.id].image) ? (
                <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-sm">
                  <img
                    src={CurrentSection.isCustom ? customSections[CurrentSection.customIndex].image : data[CurrentSection.id].image}
                    alt="preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
                    <p className="text-white font-bold">이미지 변경</p>
                  </div>
                </div>
              ) : (
                <>
                  <Upload className="w-8 h-8 text-slate-400 mb-2" />
                  <p className="text-sm text-slate-500">이미지 클릭 또는 드래그</p>
                </>
              )}
            </div>

            {/* Remove Image Button */}
            {(CurrentSection.isCustom ? customSections[CurrentSection.customIndex].image : data[CurrentSection.id].image) && (
              <button
                onClick={() => CurrentSection.isCustom ? handleRemoveCustomImage(CurrentSection.customIndex) : handleRemoveImage(CurrentSection.id)}
                className="w-full mt-2 py-2 text-sm text-red-500 hover:bg-red-50 rounded-lg flex items-center justify-center gap-1 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                이미지 삭제
              </button>
            )}
          </div>

          {/* Text Fields */}
          <div className="space-y-4">
            {CurrentSection.isCustom ? (
              // Custom Section Items Input
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="block text-sm font-medium text-slate-700">추가 항목 관리</label>
                </div>
                {customSections[CurrentSection.customIndex].items.map((item, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3 relative group/item">
                    <button
                      onClick={() => removeCustomSectionItem(CurrentSection.customIndex, idx)}
                      className="absolute -top-2 -right-2 bg-white text-red-500 hover:bg-red-50 p-1.5 rounded-full shadow-md border border-red-100 opacity-0 group-hover/item:opacity-100 transition-opacity"
                      title="항목 삭제"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">항목명</label>
                      <input
                        type="text"
                        className="w-full px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                        placeholder="예: 클럽하우스 (비워두면 표시 안됨)"
                        value={item.label}
                        onChange={(e) => updateCustomSectionItem(CurrentSection.customIndex, idx, 'label', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">항목내용</label>
                      <input
                        type="text"
                        className="w-full px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all font-semibold"
                        placeholder="내용을 입력하세요"
                        value={item.value}
                        onChange={(e) => updateCustomSectionItem(CurrentSection.customIndex, idx, 'value', e.target.value)}
                      />
                    </div>
                  </div>
                ))}

                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => addCustomSectionItem(CurrentSection.customIndex)}
                    className="flex-1 py-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50 hover:text-emerald-600 font-medium flex items-center justify-center gap-1 text-sm transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    항목 추가하기
                  </button>
                </div>

              </div>
            ) : (
              // Standard Section Fields
              CurrentSection.fields.map((field) => (
                <div key={field.key}>
                  <label className="block text-sm font-medium text-slate-700 mb-1">{field.label}</label>
                  <input
                    type="text"
                    value={data[CurrentSection.id][field.key] || ''}
                    onChange={(e) => handleInputChange(CurrentSection.id, field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                  />
                </div>
              ))
            )}
          </div>
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50">
          <button
            onClick={handleDownload}
            className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
          >
            <Download className="w-5 h-5" />
            전체 이미지 저장
          </button>
        </div>
      </div>

      {/* Main Preview Area */}
      <div className="flex-1 overflow-auto bg-slate-200 p-8 flex justify-center items-start">
        <div className="bg-white shadow-2xl rounded-sm overflow-hidden transform transition-all duration-300 origin-top scale-90 md:scale-100">

          {/* STITCHED PREVIEW CONTAINER */}
          <div ref={previewRef} className="w-[800px] flex flex-col bg-white">

            {/* Header / Branding */}
            <div className="bg-emerald-900 py-3 text-center text-white relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
              <h2 className="text-3xl font-extrabold tracking-widest uppercase relative z-10 font-[serif]">HANATOUR GOLF</h2>
              <p className="text-emerald-200 mt-1 text-sm tracking-[0.2em] font-light relative z-10">PREMIUM COLLECTION</p>
            </div>

            {/* SECTIONS LIST */}
            {allSections.map((section, idx) => {
              // Determine Image and Content based on type
              let displayImage = null;
              let contentData = null;
              const isCustom = section.isCustom;

              if (isCustom) {
                const customSec = customSections[section.customIndex];
                displayImage = customSec.image;
                contentData = customSec.items;
                // If no image, don't show custom section in preview
                if (!displayImage) return null;
              } else {
                const stdSec = data[section.id];
                displayImage = stdSec.image;
                if (!displayImage) return null;
                contentData = section.fields;
              }

              return (
                <div key={`${section.id}-${idx}`} className="relative w-full h-[500px] overflow-hidden group">
                  {/* Background Image */}
                  <img src={displayImage} alt="bg" className="w-full h-full object-cover brightness-110 transition-transform duration-700 group-hover:scale-105" />

                  {/* Seamless Blending Gradients */}
                  {idx > 0 && (
                    <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-black/20 to-transparent pointer-events-none"></div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-10">

                    <div className="relative z-10">
                      {/* Section Title Badge */}
                      <div className="inline-block px-4 py-1.5 bg-black/20 backdrop-blur-md border border-white/30 text-emerald-100 text-xs font-bold uppercase tracking-wider mb-6 rounded-full shadow-lg">
                        {section.title}
                      </div>

                      {/* Content Grid */}
                      <div className={`grid grid-cols-2 gap-x-12 gap-y-6 text-white ${isCustom ? 'gap-y-4' : ''}`}>
                        {isCustom ? (
                          // CUSTOM SECTION RENDER (No Labels)
                          contentData.map((item, i) => {
                            if (!item.value) return null;
                            return (
                              <div key={i} className={`flex flex-col border-l-2 border-emerald-400 pl-4 ${item.label ? '' : 'col-span-2'}`}>
                                {item.label && (
                                  <span className="text-emerald-100 text-sm font-semibold mb-1 drop-shadow-md">{item.label}</span>
                                )}
                                <span className={`text-2xl font-bold tracking-tight text-white drop-shadow-md leading-tight ${!item.label ? 'text-3xl' : ''}`}>
                                  {item.value}
                                </span>
                              </div>
                            );
                          })
                        ) : (
                          // STANDARD SECTION RENDER (With Labels)
                          contentData.map(field => {
                            const value = data[section.id][field.key];
                            if (!value) return null;

                            // Highlight Special Case
                            if (field.key === 'highlight') {
                              return (
                                <div key={field.key} className="col-span-2 mt-4 mb-2">
                                  <span className="text-3xl font-black tracking-tight text-yellow-300 drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] leading-tight block text-center">
                                    {value}
                                  </span>
                                </div>
                              );
                            }

                            return (
                              <div key={field.key} className="flex flex-col border-l-2 border-emerald-400 pl-4">
                                <span className="text-emerald-100 text-sm font-semibold mb-1 drop-shadow-md">{field.label}</span>
                                <span className="text-2xl font-bold tracking-tight text-white drop-shadow-md leading-tight">
                                  {value}
                                </span>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Decorative Icon */}
                  <div className="absolute top-8 right-8 text-white/40 mix-blend-overlay">
                    <div className="p-3 border border-white/40 rounded-full">
                      {React.cloneElement(section.icon, { className: "w-8 h-8" })}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Footer */}
            <div className="bg-black py-8 text-center text-slate-500 text-sm border-t border-slate-800">
              <p className="tracking-widest uppercase text-xs">Premium Golf Selection</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
