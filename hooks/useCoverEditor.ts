import { useState, useCallback } from 'react';
import { Canvas, FabricObject, Textbox, FabricImage, Shadow, Gradient } from 'fabric';
import { toast } from '@/hooks/use-toast';

interface HistoryItem {
  action: 'add' | 'remove' | 'modify';
  object: FabricObject;
  state?: any;
}

export const useCoverEditor = () => {
  const [canvas, setCanvas] = useState<Canvas | null>(null);
  const [selectedObject, setSelectedObject] = useState<FabricObject | null>(null);
  const [undoHistory, setUndoHistory] = useState<HistoryItem[]>([]);
  const [redoHistory, setRedoHistory] = useState<HistoryItem[]>([]);

  const addToHistory = useCallback((action: HistoryItem['action'], object: FabricObject) => {
    const clonedObject = object.toObject();
    setUndoHistory(prev => [...prev, { action, object, state: clonedObject }]);
    setRedoHistory([]);
  }, []);

  const handleUndo = useCallback(() => {
    if (undoHistory.length > 0 && canvas) {
      const lastAction = undoHistory[undoHistory.length - 1];
      setUndoHistory(prev => prev.slice(0, -1));
      setRedoHistory(prev => [...prev, lastAction]);

      switch (lastAction.action) {
        case 'add':
          canvas.remove(lastAction.object);
          break;
        case 'remove':
          canvas.add(lastAction.object);
          break;
        case 'modify':
          if (lastAction.state) {
            lastAction.object.set(lastAction.state);
            lastAction.object.setCoords();
          }
          break;
      }
      canvas.requestRenderAll();
    }
  }, [undoHistory, canvas]);

  const handleRedo = useCallback(() => {
    if (redoHistory.length > 0 && canvas) {
      const lastAction = redoHistory[redoHistory.length - 1];
      setRedoHistory(prev => prev.slice(0, -1));
      setUndoHistory(prev => [...prev, lastAction]);

      switch (lastAction.action) {
        case 'add':
          canvas.add(lastAction.object);
          break;
        case 'remove':
          canvas.remove(lastAction.object);
          break;
        case 'modify':
          if (lastAction.state) {
            lastAction.object.set(lastAction.state);
            lastAction.object.setCoords();
          }
          break;
      }
      canvas.requestRenderAll();
    }
  }, [redoHistory, canvas]);

  const handleExport = useCallback(async () => {
    if (!canvas) return;

    try {
      // 获取用户状态
      const userResponse = await fetch('/api/user/profile');
      const userData = await userResponse.json();
      const isVip = userData.plan_type !== 'free';

      // 创建临时画布用于导出 - 修复：添加必需的 properties 参数
      const tempCanvas = await canvas.clone(['width', 'height']);
      
      if (!isVip) {
        // 非会员添加水印
        const watermark = new Textbox('VideoFlow', {
          left: (await tempCanvas.getWidth()) - 150,
          top: (await tempCanvas.getHeight()) - 50,
          fontSize: 16,
          fill: 'rgba(255,255,255,0.7)',
          fontFamily: 'Arial',
          selectable: false,
          evented: false
        });
        await tempCanvas.add(watermark);
      }

      // 导出图片 - 修复：添加必需的 multiplier 属性
      const dataURL = await tempCanvas.toDataURL({
        format: 'png',
        quality: 1,
        multiplier: 1
      });

      const link = document.createElement('a');
      link.href = dataURL;
      link.download = 'cover.png';
      link.click();

      if (!isVip) {
        toast({
          title: "导出成功",
          description: "升级为会员可去除水印",
          variant: "default",
        });
      } else {
        toast({
          title: "导出成功",
          variant: "default",
        });
      }
    } catch (error) {
      console.error('导出失败:', error);
      toast({
        title: "导出失败",
        variant: "destructive",
      });
    }
  }, [canvas]);

  return {
    canvas,
    setCanvas,
    selectedObject,
    setSelectedObject,
    undoHistory,
    redoHistory,
    addToHistory,
    handleUndo,
    handleRedo,
    handleExport
  };
};