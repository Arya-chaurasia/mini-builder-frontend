
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import FormBlock from "../components/Blocks/FormBlock";
import TextBlock from "../components/Blocks/TextBlock";
import ButtonBlock from "../components/Blocks/ButtonBlock";
import ImageBlock from "../components/Blocks/ImageBlock";
import { CardBlock, DividerBlock, ListBlock } from "../components/Blocks/CardBlock";
import { getPreview } from "../apis/pageApi";

const PreviewPage = () => {
  const { pageId } = useParams();
  const navigate = useNavigate();
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadPage = async () => {
      try {
        setLoading(true);
        const response = await getPreview(pageId);
        if (response?.success) {
          setPage(response.data);
        } else {
          setError(response?.message || 'Failed to load page');
        }
      } catch (err) {
        console.error('Error loading preview:', err);
        setError('Failed to load page');
      } finally {
        setLoading(false);
      }
    };
    
    if (pageId) {
      loadPage();
    } else {
      setError('No page ID provided');
      setLoading(false);
    }
  }, [pageId]);

  const renderBlock = (block) => {
    const blockProps = {
      key: block._id || block.id,
      block: {
        ...block,
        id: block._id || block.id, // Normalize ID field
        isPreview: true
      }
    };

    try {
      switch (block.type) {
        case "text":
          return <TextBlock {...blockProps} />;
        case "button":
          return <ButtonBlock {...blockProps} />;
        case "image":
          return <ImageBlock {...blockProps} />;
        case "card":
          return <CardBlock {...blockProps} />;
        case "list":
          return <ListBlock {...blockProps} />;
        case "divider":
          return <DividerBlock {...blockProps} />;
        case "form":
          return <FormBlock {...blockProps} />;
        case "container":
          return renderContainer(block);
        default:
          return (
            <div key={block._id || block.id} className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
              <p className="text-yellow-800">
                Unknown block type: {block.type}
              </p>
            </div>
          );
      }
    } catch (error) {
      console.error(`Error rendering ${block.type} block:`, error);
      return (
        <div key={block._id || block.id} className="p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-800">
            Error rendering {block.type} block
          </p>
        </div>
      );
    }
  };

  const renderContainer = (container) => {
    const blockId = container._id || container.id;
    const childBlocks = page.blocks.filter(block => block.parentId === blockId);
    const sortedChildren = childBlocks.sort((a, b) => (a.order || 0) - (b.order || 0));
    
    const containerStyle = {
      ...container.styles,
      display: 'flex',
      flexDirection: container.content?.layout === 'horizontal' ? 'row' : 'column',
      gap: container.styles?.gap || '16px',
    };

    return (
      <div key={blockId} style={containerStyle} className="container-block">
        {sortedChildren.map(childBlock => renderBlock(childBlock))}
      </div>
    );
  };

  const getTopLevelBlocks = () => {
    if (!page?.blocks) return [];
    return page.blocks
      .filter(block => !block.parentId)
      .sort((a, b) => (a.order || 0) - (b.order || 0));
  };

  // if (loading) {
  //   return (
  //     <div className="min-h-screen flex items-center justify-center bg-gray-50">
  //       <div className="text-center">
  //         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
  //         <p className="text-gray-600">Loading page...</p>
  //       </div>
  //     </div>
  //   );
  // }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md">
          
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Page Not Found</h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="space-x-3">
            {/* <button
              onClick={() => navigate(-1)}
              className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
            >
              Go Back
            </button> */}
            <button
              onClick={() => navigate('/')}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!page) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Page not found</h1>
          <p className="text-gray-600">The requested page could not be found.</p>
        </div>
      </div>
    );
  }

  const topLevelBlocks = getTopLevelBlocks();

  return (
    <div className="min-h-screen bg-white">
      {/* Preview Header */}
      <div className="sticky top-0 z-50 bg-gray-900 text-white px-6 py-3 shadow-md">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
            >
              <span>←</span>
              <span>Back</span>
            </button>
            <div className="w-px h-6 bg-gray-600"></div>
            <div>
              <h1 className="font-medium">{page.title}</h1>
              <p className="text-sm text-gray-400">Preview Mode</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${page.status === 'published' ? 'bg-green-400' : 'bg-yellow-400'}`}></div>
              <span className="text-sm text-gray-300">
                {page.status === 'published' ? 'Published' : 'Draft'}
              </span>
            </div>
            
            <div className="w-px h-6 bg-gray-600"></div>
            
            <button
              onClick={() => navigate('/')}
              className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
            >
              Edit Page
            </button>
          </div>
        </div>
      </div>

      {/* Page Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {topLevelBlocks.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📄</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Empty Page</h2>
            <p className="text-gray-600 mb-6">This page doesn't have any content yet.</p>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Add Content
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {topLevelBlocks.map(block => renderBlock(block))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t bg-gray-50 px-6 py-8">
        <div className="max-w-6xl mx-auto text-center text-gray-600">
          <p className="text-sm">
            Built with PageBuilder • 
            <button 
              onClick={() => navigate('/')}
              className="ml-1 text-blue-600 hover:text-blue-800"
            >
              Edit this page
            </button>
          </p>
          {page.updatedAt && (
            <p className="text-xs mt-2">
              Last updated: {new Date(page.updatedAt).toLocaleString()}
            </p>
          )}
        </div>
      </footer>
    </div>
  );
};

export default PreviewPage;