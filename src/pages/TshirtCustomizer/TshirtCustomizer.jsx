import React, { useState, useRef, useCallback, useEffect } from 'react';

// Lucide React Icons as components
const UploadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="17 8 12 3 7 8"></polyline>
    <line x1="12" y1="3" x2="12" y2="15"></line>
  </svg>
);

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

const TypeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="4 7 4 4 20 4 20 7"></polyline>
    <line x1="9" y1="20" x2="15" y2="20"></line>
    <line x1="12" y1="4" x2="12" y2="20"></line>
  </svg>
);

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
  </svg>
);

const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.582a.5.5 0 0 1 0 .962L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>
    <path d="M20 3v4"/>
    <path d="M22 5h-4"/>
    <path d="M4 17v2"/>
    <path d="M5 18H3"/>
  </svg>
);

const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18"/>
    <path d="M6 6l12 12"/>
  </svg>
);

const LoaderIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-spin">
    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
  </svg>
);

const TShirtIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23Z"/>
  </svg>
);

const CanvasEditor = () => {
  const [canvasElements, setCanvasElements] = useState([]);
  const [selectedElement, setSelectedElement] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [editingText, setEditingText] = useState('');
  const [showAIPrompt, setShowAIPrompt] = useState(false);
  const [aiPrompt, setAIPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  // T-shirt template URL - using a more reliable source
  const TSHIRT_TEMPLATE = 'data:image/svg+xml;base64,' + btoa(`
    <svg width="400" height="500" viewBox="0 0 400 500" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- T-shirt shape -->
      <path d="M80 120L80 480C80 490 90 500 100 500L300 500C310 500 320 490 320 480L320 120L360 100L380 80L380 40C380 30 370 20 360 20L280 20C280 20 280 0 200 0C120 0 120 20 120 20L40 20C30 20 20 30 20 40L20 80L40 100L80 120Z" fill="#2D2D2D" stroke="#1A1A1A" stroke-width="2"/>
      <!-- Neck opening -->
      <path d="M160 20C160 20 170 50 200 50C230 50 240 20 240 20" fill="#F5F5F5"/>
      <!-- Sleeves -->
      <path d="M20 40L40 100L80 120L80 140L40 120L20 60L20 40Z" fill="#2D2D2D" stroke="#1A1A1A" stroke-width="1"/>
      <path d="M380 40L360 100L320 120L320 140L360 120L380 60L380 40Z" fill="#2D2D2D" stroke="#1A1A1A" stroke-width="1"/>
    </svg>
  `);
  
  // Backup external URL
  const EXTERNAL_TSHIRT_TEMPLATE = '/mockup-black.png';
  
  // Pollinations API base URL
  const POLLINATIONS_API = 'https://image.pollinations.ai/prompt/';

  // Add T-shirt template to canvas
  const addTShirtTemplate = () => {
    console.log('Adding t-shirt template to canvas...');
    
    // Try with SVG first (more reliable)
    const canvasWidth = 800;
    const canvasHeight = 600;
    const width = 300; // Fixed size for SVG
    const height = 375; // Maintain aspect ratio
    
    // Calculate center position
    const centerX = (canvasWidth - width) / 2;
    const centerY = (canvasHeight - height) / 2;
    
    const newTShirt = {
      id: Date.now(),
      type: 'image',
      src: TSHIRT_TEMPLATE,
      x: centerX,
      y: centerY,
      width: width,
      height: height,
      isTShirtTemplate: true
    };
    
    console.log('Adding t-shirt element:', newTShirt);
    
    setCanvasElements(prev => {
      const updated = [...prev, newTShirt];
      console.log('Updated canvas elements:', updated);
      return updated;
    });
    setSelectedElement(newTShirt);
  };

  // Add external T-shirt template (as backup)
  const addExternalTShirtTemplate = () => {
    console.log('Adding external t-shirt template to canvas...');
    
    const image = new Image();
    image.crossOrigin = 'anonymous';
    
    image.onload = () => {
      console.log('External t-shirt image loaded successfully');
      const canvasWidth = 800;
      const canvasHeight = 600;
      const maxWidth = 800;
      const maxHeight = 600;
      
      let width = image.width;
      let height = image.height;
      
      if (width > maxWidth) {
        height = (maxWidth / width) * height;
        width = maxWidth;
      }
      if (height > maxHeight) {
        width = (maxHeight / height) * width;
        height = maxHeight;
      }
      
      const centerX = (canvasWidth - width) / 2;
      const centerY = (canvasHeight - height) / 2;
      
      const newTShirt = {
        id: Date.now(),
        type: 'image',
        src: EXTERNAL_TSHIRT_TEMPLATE,
        x: centerX,
        y: centerY,
        width: width,
        height: height,
        isTShirtTemplate: true
      };
      
      setCanvasElements(prev => [...prev, newTShirt]);
      setSelectedElement(newTShirt);
    };
    
    image.onerror = (error) => {
      console.error('Failed to load external t-shirt image:', error);
      alert('Failed to load t-shirt template. Please try the SVG version.');
    };
    
    image.src = EXTERNAL_TSHIRT_TEMPLATE;
  };

  // Handle image upload
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const image = new Image();
        image.src = e.target.result;
        image.onload = () => {
          const canvasWidth = 800;
          const canvasHeight = 600;
          const maxWidth = 200;
          const maxHeight = 300;
          
          // Calculate aspect ratio and new dimensions
          let width = image.width;
          let height = image.height;
          
          if (width > maxWidth) {
            height = (maxWidth / width) * height;
            width = maxWidth;
          }
          if (height > maxHeight) {
            width = (maxHeight / height) * width;
            height = maxHeight;
          }
          
          // Calculate center position
          const centerX = (canvasWidth - width) / 2;
          const centerY = (canvasHeight - height) / 2;
          
          const newImage = {
            id: Date.now(),
            type: 'image',
            src: image.src,
            x: centerX,
            y: centerY,
            width: width,
            height: height,
            isAI: true,
            prompt: aiPrompt.trim()
          };
          
          setCanvasElements(prev => [...prev, newImage]);
          setSelectedElement(newImage);
        };
      };
      reader.readAsDataURL(file);
    }
    // Reset file input
    event.target.value = '';
  };

  // Generate AI image
  const generateAIImage = async () => {
    if (!aiPrompt.trim()) {
      alert('Please enter a prompt for image generation');
      return;
    }

    setIsGenerating(true);
    
    try {
      const encodedPrompt = encodeURIComponent(aiPrompt.trim());
      const imageUrl = `${POLLINATIONS_API}${encodedPrompt}?width=512&height=512&seed=${Math.floor(Math.random() * 1000000)}`;

      console.log('AI image URL:', imageUrl);
      
      // Create a new image element to test if the image loads
      const testImage = new Image();
      testImage.crossOrigin = 'anonymous';
      
      testImage.onload = () => {
        const canvasWidth = 800;
        const canvasHeight = 600;
        const maxWidth = 200;
        const maxHeight = 200;
        
        // Calculate aspect ratio and new dimensions
        let width = testImage.width;
        let height = testImage.height;
        
        if (width > maxWidth) {
          height = (maxWidth / width) * height;
          width = maxWidth;
        }
        if (height > maxHeight) {
          width = (maxHeight / height) * width;
          height = maxHeight;
        }
        
        // Calculate center position
        const centerX = (canvasWidth - width) / 2;
        const centerY = (canvasHeight - height) / 2;
        
        const newImage = {
          id: Date.now(),
          type: 'image',
          src: imageUrl,
          x: centerX,
          y: centerY,
          width: width,
          height: height,
          isAI: true,
          prompt: aiPrompt.trim()
        };
        
        setCanvasElements(prev => [...prev, newImage]);
        setSelectedElement(newImage);
        setShowAIPrompt(false);
        setAIPrompt('');
        setIsGenerating(false);
      };

      testImage.onerror = () => {
        alert('Failed to generate image. Please try a different prompt.');
        setIsGenerating(false);
      };

      testImage.src = imageUrl;
      
    } catch (error) {
      console.error('Error generating AI image:', error);
      alert('Failed to generate image. Please try again.');
      setIsGenerating(false);
    }
  };

  // Add text element
  const addTextElement = () => {
    const newElement = {
      id: Date.now(),
      type: 'text',
      content: 'Your Text Here',
      x: 300,
      y: 200,
      fontSize: 32,
      color: '#ffffff',
      fontWeight: 'bold',
      fontFamily: 'Arial'
    };
    setCanvasElements(prev => [...prev, newElement]);
    setSelectedElement(newElement);
    setEditingText('Your Text Here');
  };

  // Handle mouse down on element
  const handleMouseDown = (e, element) => {
    e.preventDefault();
    e.stopPropagation();
    
    const rect = canvasRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    setSelectedElement(element);
    setIsDragging(true);
    setDragOffset({
      x: mouseX - element.x,
      y: mouseY - element.y
    });
    
    if (element.type === 'text') {
      setEditingText(element.content);
    }
  };

  // Handle mouse move on canvas
  const handleMouseMove = useCallback((e) => {
    if (!isDragging || !selectedElement) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const newX = mouseX - dragOffset.x;
    const newY = mouseY - dragOffset.y;
    
    // Keep elements within canvas bounds
    const maxX = 800 - (selectedElement.width || 100);
    const maxY = 600 - (selectedElement.height || 50);
    const boundedX = Math.max(0, Math.min(newX, maxX));
    const boundedY = Math.max(0, Math.min(newY, maxY));
    
    setCanvasElements(elements =>
      elements.map(el =>
        el.id === selectedElement.id
          ? { ...el, x: boundedX, y: boundedY }
          : el
      )
    );
    
    // Update selected element reference
    setSelectedElement(prev => ({ ...prev, x: boundedX, y: boundedY }));
  }, [isDragging, selectedElement, dragOffset]);

  // Handle mouse up
  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Add global mouse event listeners
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  // Handle text edit
  const handleTextEdit = (elementId, newContent) => {
    setCanvasElements(elements =>
      elements.map(el =>
        el.id === elementId
          ? { ...el, content: newContent }
          : el
      )
    );
  };

  // Handle text input change
  const handleTextInputChange = (value) => {
    setEditingText(value);
    if (selectedElement && selectedElement.type === 'text') {
      handleTextEdit(selectedElement.id, value);
    }
  };

  // Delete element
  const deleteElement = (elementId) => {
    setCanvasElements(elements => elements.filter(el => el.id !== elementId));
    if (selectedElement && selectedElement.id === elementId) {
      setSelectedElement(null);
      setEditingText('');
    }
  };

  // Download canvas as image
  const downloadCanvas = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 600;
    
    // Create a promise to handle image loading
    const loadImage = (src) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = () => {
          console.warn('Failed to load image:', src);
          resolve(null);
        };
        img.src = src;
      });
    };
    
    // Main download function
    const performDownload = async () => {
      try {
        // Set white background
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw all design elements (including t-shirt template if added)
        for (const element of canvasElements) {
          if (element.type === 'text') {
            ctx.font = `${element.fontWeight} ${element.fontSize}px ${element.fontFamily}`;
            ctx.fillStyle = element.color;
            ctx.textBaseline = 'top';
            
            // Add text shadow for better visibility
            ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
            ctx.shadowOffsetX = 2;
            ctx.shadowOffsetY = 2;
            ctx.shadowBlur = 4;
            
            ctx.fillText(element.content, element.x, element.y);
            
            // Reset shadow
            ctx.shadowColor = 'transparent';
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
            ctx.shadowBlur = 0;
            
          } else if (element.type === 'image') {
            const img = await loadImage(element.src);
            if (img) {
              ctx.drawImage(img, element.x, element.y, element.width, element.height);
            }
          }
        }
        
        // Trigger download
        canvas.toBlob((blob) => {
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.download = 'tshirt-design.png';
          link.href = url;
          link.click();
          URL.revokeObjectURL(url);
        }, 'image/png', 1.0);
        
      } catch (error) {
        console.error('Error during canvas download:', error);
        alert('Failed to download the design. Please try again.');
      }
    };
    
    performDownload();
  };

  return (
    <div className="flex h-screen bg-gray-100 pt-32">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg flex flex-col">
        <div className="p-4 border-b">
          <h1 className="text-xl font-bold text-gray-800">T-Shirt Designer</h1>
        </div>
        
        {/* Upload Section */}
        <div className="p-4 border-b">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            accept="image/*"
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current.click()}
            className="w-full flex items-center justify-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors mb-2"
          >
            <UploadIcon />
            Upload Image
          </button>
        </div>
        
        {/* Tools */}
        <div className="p-4 flex-1 overflow-y-auto">
          <h3 className="text-sm font-semibold text-gray-600 mb-3">Design Tools</h3>
          <div className="space-y-2">
            <button
              onClick={addTextElement}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors bg-blue-500 text-white hover:bg-blue-600"
            >
              <TypeIcon />
              Add Text
            </button>
            
            <button
              onClick={() => setShowAIPrompt(true)}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors bg-purple-500 text-white hover:bg-purple-600"
              disabled={isGenerating}
            >
              {isGenerating ? <LoaderIcon /> : <SparklesIcon />}
              {isGenerating ? 'Generating...' : 'AI Generate'}
            </button>
          </div>
          
          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-600">
              💡 <strong>Tip:</strong> Click the t-shirt template at the bottom of the canvas to add it to your design, then drag any element to move it around!
            </p>
          </div>
          
          {/* Elements List */}
          {canvasElements.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-gray-600 mb-3">Design Elements</h3>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {canvasElements.map(element => (
                  <div 
                    key={element.id} 
                    className={`p-3 rounded-lg border-2 transition-colors cursor-pointer ${
                      selectedElement?.id === element.id 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 bg-gray-50 hover:border-gray-300'
                    }`}
                    onClick={() => {
                      setSelectedElement(element);
                      if (element.type === 'text') {
                        setEditingText(element.content);
                      }
                    }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-gray-500 uppercase flex items-center gap-1">
                        {element.isTShirtTemplate ? 'T-SHIRT' : element.type}
                        {element.isAI && <SparklesIcon />}
                        {element.isTShirtTemplate && <TShirtIcon />}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteElement(element.id);
                        }}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <TrashIcon />
                      </button>
                    </div>
                    {element.type === 'text' && selectedElement?.id === element.id ? (
                      <input
                        type="text"
                        value={editingText}
                        onChange={(e) => handleTextInputChange(e.target.value)}
                        className="w-full p-2 text-sm border border-gray-300 rounded"
                        placeholder="Enter your text..."
                        onClick={(e) => e.stopPropagation()}
                      />
                    ) : element.type === 'text' ? (
                      <div className="text-sm text-gray-700 truncate">
                        {element.content}
                      </div>
                    ) : element.type === 'image' ? (
                      <div className="text-sm text-gray-700">
                        <img 
                          src={element.src} 
                          alt="Design element" 
                          className="w-16 h-16 object-cover rounded border mb-1"
                        />
                        {element.isAI && element.prompt && (
                          <div className="text-xs text-purple-600 truncate" title={element.prompt}>
                            "{element.prompt}"
                          </div>
                        )}
                        {element.isTShirtTemplate && (
                          <div className="text-xs text-gray-600">
                            Template
                          </div>
                        )}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        
        {/* Download Button */}
        <div className="p-4 border-t">
          <button
            onClick={downloadCanvas}
            className="w-full flex items-center justify-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
          >
            <DownloadIcon />
            Download Design
          </button>
        </div>
      </div>
      
      {/* AI Prompt Modal */}
      {showAIPrompt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 max-w-90vw">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <SparklesIcon />
                AI Image Generator
              </h2>
              <button
                onClick={() => {
                  setShowAIPrompt(false);
                  setAIPrompt('');
                }}
                className="text-gray-500 hover:text-gray-700"
                disabled={isGenerating}
              >
                <XIcon />
              </button>
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Describe the image you want to generate:
              </label>
              <textarea
                value={aiPrompt}
                onChange={(e) => setAIPrompt(e.target.value)}
                placeholder="e.g., a cute cartoon cat wearing sunglasses, digital art style"
                className="w-full p-3 border border-gray-300 rounded-lg resize-none h-24 text-sm"
                disabled={isGenerating}
              />
            </div>
            
            <div className="mb-4 p-3 bg-purple-50 rounded-lg">
              <p className="text-xs text-purple-700">
                <strong>Tips:</strong> Be specific about style, colors, and details for best results. 
                Try words like "digital art", "cartoon", "realistic", "minimalist", etc.
              </p>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowAIPrompt(false);
                  setAIPrompt('');
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                disabled={isGenerating}
              >
                Cancel
              </button>
              <button
                onClick={generateAIImage}
                className="flex-1 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                disabled={isGenerating || !aiPrompt.trim()}
              >
                {isGenerating ? (
                  <>
                    <LoaderIcon />
                    Generating...
                  </>
                ) : (
                  <>
                    <SparklesIcon />
                    Generate
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          <div
            ref={canvasRef}
            className="relative w-[800px] h-[600px] select-none bg-gray-50"
            style={{
              cursor: isDragging ? 'grabbing' : 'default'
            }}
          >
            {/* Helper text when canvas is empty */}
            {canvasElements.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                  <p className="text-gray-400 text-lg mb-2">Start designing your t-shirt!</p>
                  <p className="text-gray-300 text-sm">Click the t-shirt template below or use the tools in the sidebar</p>
                </div>
              </div>
            )}
            
            {/* Render canvas elements */}
            {canvasElements.map(element => {
              const isSelected = selectedElement?.id === element.id;
              
              return (
                <div key={element.id}>
                  {element.type === 'text' && (
                    <div
                      style={{
                        position: 'absolute',
                        left: element.x,
                        top: element.y,
                        fontSize: element.fontSize,
                        color: element.color,
                        fontWeight: element.fontWeight,
                        fontFamily: element.fontFamily,
                        textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
                        userSelect: 'none',
                        cursor: isDragging && isSelected ? 'grabbing' : 'grab',
                        border: isSelected ? '2px dashed #3b82f6' : 'none',
                        padding: isSelected ? '4px' : '0',
                        transform: isSelected ? 'translate(-6px, -6px)' : 'none'
                      }}
                      onMouseDown={(e) => handleMouseDown(e, element)}
                    >
                      {element.content}
                    </div>
                  )}
                  
                  {element.type === 'image' && (
                    <div
                      style={{
                        position: 'absolute',
                        left: element.x,
                        top: element.y,
                        width: element.width,
                        height: element.height,
                        cursor: isDragging && isSelected ? 'grabbing' : 'grab',
                        border: isSelected ? '2px dashed #3b82f6' : 'none',
                        padding: isSelected ? '4px' : '0',
                        transform: isSelected ? 'translate(-6px, -6px)' : 'none'
                      }}
                      onMouseDown={(e) => handleMouseDown(e, element)}
                    >
                      <img 
                        src={element.src} 
                        alt="Design element" 
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'contain',
                          pointerEvents: 'none',
                          userSelect: 'none',
                          WebkitUserDrag: 'none'
                        }}
                        draggable={false}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        
        {/* T-Shirt Template Selector */}
        <div className="mt-6 bg-white rounded-lg shadow-lg p-4">
          <h3 className="text-sm font-semibold text-gray-600 mb-3 flex items-center gap-2">
            <TShirtIcon />
            T-Shirt Templates
          </h3>
          <div className="flex justify-center gap-4">
            {/* SVG T-shirt Template */}
            <div 
              className="relative cursor-pointer group transition-transform hover:scale-105"
              onClick={addTShirtTemplate}
            >
              <div className="w-24 h-24 border-2 border-gray-200 group-hover:border-blue-400 transition-colors rounded-lg flex items-center justify-center bg-gray-800">
                <svg width="60" height="75" viewBox="0 0 400 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M80 120L80 480C80 490 90 500 100 500L300 500C310 500 320 490 320 480L320 120L360 100L380 80L380 40C380 30 370 20 360 20L280 20C280 20 280 0 200 0C120 0 120 20 120 20L40 20C30 20 20 30 20 40L20 80L40 100L80 120Z" fill="#2D2D2D" stroke="#1A1A1A" strokeWidth="2"/>
                  <path d="M160 20C160 20 170 50 200 50C230 50 240 20 240 20" fill="#F5F5F5"/>
                  <path d="M20 40L40 100L80 120L80 140L40 120L20 60L20 40Z" fill="#2D2D2D" stroke="#1A1A1A" strokeWidth="1"/>
                  <path d="M380 40L360 100L320 120L320 140L360 120L380 60L380 40Z" fill="#2D2D2D" stroke="#1A1A1A" strokeWidth="1"/>
                </svg>
              </div>
              <div className="absolute inset-0 bg-blue-500 bg-opacity-0 group-hover:bg-opacity-10 rounded-lg transition-all flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 text-xs font-medium bg-blue-500 px-2 py-1 rounded">
                  Click to Add
                </span>
              </div>
            </div>
            
            {/* External T-shirt Template */}
            <div 
              className="relative cursor-pointer group transition-transform hover:scale-105"
              onClick={addExternalTShirtTemplate}
            >
              <img 
                src={EXTERNAL_TSHIRT_TEMPLATE} 
                alt="Black T-Shirt Template" 
                className="w-24 h-24 object-cover rounded-lg border-2 border-gray-200 group-hover:border-blue-400 transition-colors"
              />
              <div className="absolute inset-0 bg-blue-500 bg-opacity-0 group-hover:bg-opacity-10 rounded-lg transition-all flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 text-xs font-medium bg-blue-500 px-2 py-1 rounded">
                  Real Photo
                </span>
              </div>
            </div>
          </div>
          <p className="text-xs text-gray-500 text-center mt-2">
            Click any t-shirt to add it as an editable element to your canvas
          </p>
        </div>
      </div>
    </div>
  );
};

export default CanvasEditor;