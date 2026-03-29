'use client';

import {
  useState,
  useRef,
  useEffect,
  type ChangeEvent,
  type KeyboardEvent,
} from 'react';
import Image from 'next/image';
import { 
  Send, 
  Paperclip, 
  Image as ImageIcon, 
  Mic, 
  Smile, 
  X, 
  Loader2, 
  StopCircle,
  FileText
} from 'lucide-react';

interface MessageFormProps {
  chatId: string;
  onSendMessage: (content: string, type?: string, media?: File) => void;
  onTypingStart?: () => void;
  onTypingStop?: () => void;
  disabled?: boolean;
}

export default function MessageForm({ 
  chatId, 
  onSendMessage, 
  onTypingStart, 
  onTypingStop,
  disabled = false 
}: MessageFormProps) {
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [mediaPreview, setMediaPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const recordingIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [message]);

  // Typing indicator
  const handleTyping = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setMessage(newValue);
    
    if (!isTyping && newValue.length > 0) {
      setIsTyping(true);
      onTypingStart?.();
    }
    
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    
    typingTimeoutRef.current = setTimeout(() => {
      if (isTyping) {
        setIsTyping(false);
        onTypingStop?.();
      }
    }, 1000);
  };

  // Send message
  const handleSend = async () => {
    if (selectedFile) {
      setUploading(true);
      try {
        await onSendMessage('', getFileType(selectedFile.type), selectedFile);
      } finally {
        setUploading(false);
        clearMediaPreview();
      }
    } else if (message.trim()) {
      onSendMessage(message.trim(), 'text');
      setMessage('');
      
      // Reset typing indicator
      if (isTyping) {
        setIsTyping(false);
        onTypingStop?.();
      }
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      
      // Reset textarea height
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  // Handle Enter key (Shift+Enter for new line)
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // File selection
  const handleFileSelect = (type: 'image' | 'file') => {
    if (type === 'image') {
      imageInputRef.current?.click();
    } else {
      fileInputRef.current?.click();
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>, fileType: string) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('File too large. Max size is 10MB');
      return;
    }
    
    setSelectedFile(file);
    
    // Create preview for images
    if (fileType === 'image' && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setMediaPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setMediaPreview(null);
    }
  };

  // Voice recording
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream, {
        mimeType: 'audio/webm'
      });
      audioChunksRef.current = [];
      
      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };
      
      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const audioFile = new File([audioBlob], `voice_${Date.now()}.webm`, { type: 'audio/webm' });
        setSelectedFile(audioFile);
        
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
        
        // Clear recording interval
        if (recordingIntervalRef.current) {
          clearInterval(recordingIntervalRef.current);
        }
        setRecordingTime(0);
      };
      
      mediaRecorderRef.current.start();
      setIsRecording(true);
      
      // Start timer
      recordingIntervalRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Unable to access microphone. Please check permissions.');
    }
  };
  
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };
  
  const cancelRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      const tracks = mediaRecorderRef.current.stream.getTracks();
      mediaRecorderRef.current.onstop = null;
      mediaRecorderRef.current.stop();
      tracks.forEach(track => track.stop());
      setIsRecording(false);
    }
    if (recordingIntervalRef.current) {
      clearInterval(recordingIntervalRef.current);
    }
    setRecordingTime(0);
  };
  
  // Clear media preview
  const clearMediaPreview = () => {
    setSelectedFile(null);
    setMediaPreview(null);
    if (imageInputRef.current) imageInputRef.current.value = '';
    if (fileInputRef.current) fileInputRef.current.value = '';
  };
  
  // Get file type for message
  const getFileType = (mimeType: string): string => {
    if (mimeType.startsWith('image/')) return 'image';
    if (mimeType.startsWith('audio/')) return 'voice';
    if (mimeType.startsWith('video/')) return 'video';
    return 'file';
  };
  
  // Format recording time
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  // Common emojis
  const emojis = ['😀', '😂', '😍', '😢', '🔥', '👍', '❤️', '🎉', '😎', '🤔', '🙏', '💀'];
  
  const addEmoji = (emoji: string) => {
    setMessage(prev => prev + emoji);
    setShowEmojiPicker(false);
    textareaRef.current?.focus();
  };
  
  return (
    <div key={chatId} className="border-t border-white/[0.04] bg-[#0a0a0c]/95 backdrop-blur-xl px-6 py-4 z-20">
      {/* Media Preview */}
      {mediaPreview && (
        <div className="mb-3 relative inline-block max-h-32">
          <Image
            src={mediaPreview}
            alt="Preview"
            width={320}
            height={128}
            unoptimized
            className="max-h-32 w-auto rounded-lg border border-white/20 object-contain"
          />
          <button
            onClick={clearMediaPreview}
            className="absolute -top-2 -right-2 p-1 bg-red-500 rounded-full hover:bg-red-600 transition shadow-lg"
          >
            <X className="h-3 w-3 text-white" />
          </button>
        </div>
      )}
      
      {/* File Preview (non-image) */}
      {selectedFile && !mediaPreview && (
        <div className="mb-3 p-3 bg-white/5 rounded-lg border border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-cyan-400/90" />
            <span className="text-sm text-gray-300">{selectedFile.name}</span>
            <span className="text-xs text-gray-500">
              ({(selectedFile.size / 1024).toFixed(1)} KB)
            </span>
          </div>
          <button
            onClick={clearMediaPreview}
            className="p-1 text-gray-400 hover:text-white transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
      
      {/* Recording Indicator */}
      {isRecording && (
        <div className="mb-3 p-3 bg-red-500/10 rounded-lg border border-red-500/20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-sm text-red-400 font-medium">Recording voice message...</span>
            <span className="text-xs text-red-400 font-mono">{formatTime(recordingTime)}</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={stopRecording}
              className="px-3 py-1 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition"
            >
              Send
            </button>
            <button
              onClick={cancelRecording}
              className="px-3 py-1 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
      
      {/* Input Area */}
      <div className="flex items-end gap-3 max-w-6xl mx-auto">
        {/* Attachment Buttons */}
        <div className="flex items-center gap-0.5 mb-1.5 p-1 rounded-2xl bg-[#111114] border border-white/[0.04] shadow-sm">
          <button
            type="button"
            onClick={() => handleFileSelect('image')}
            className="rounded-xl p-2.5 text-neutral-400 transition-colors hover:bg-white/[0.04] hover:text-cyan-400"
            title="Upload image"
            disabled={disabled || isRecording}
          >
            <ImageIcon className="h-[18px] w-[18px]" />
          </button>
          <button
            type="button"
            onClick={() => handleFileSelect('file')}
            className="rounded-xl p-2.5 text-neutral-400 transition-colors hover:bg-white/[0.04] hover:text-cyan-400"
            title="Upload file"
            disabled={disabled || isRecording}
          >
            <Paperclip className="h-[18px] w-[18px]" />
          </button>
          <button
            type="button"
            onClick={isRecording ? stopRecording : startRecording}
            className={`p-2.5 rounded-xl transition-colors ${
              isRecording 
                ? 'text-red-500 bg-red-500/10 hover:bg-red-500/20' 
                : 'text-neutral-400 hover:bg-white/[0.04] hover:text-cyan-400'
            }`}
            title={isRecording ? 'Stop recording' : 'Record voice message'}
            disabled={disabled}
          >
            {isRecording ? <StopCircle className="h-[18px] w-[18px]" /> : <Mic className="h-[18px] w-[18px]" />}
          </button>
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="rounded-xl p-2.5 text-neutral-400 transition-colors hover:bg-white/[0.04] hover:text-cyan-400"
              title="Add emoji"
              disabled={disabled || isRecording}
            >
              <Smile className="h-[18px] w-[18px]" />
            </button>
            
            {/* Emoji Picker */}
            {showEmojiPicker && (
              <div className="absolute bottom-full left-0 z-50 mb-4 rounded-xl border border-white/[0.06] bg-[#111114]/95 backdrop-blur shadow-2xl p-2">
                <div className="grid grid-cols-6 gap-1">
                  {emojis.map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => addEmoji(emoji)}
                      className="w-9 h-9 text-xl hover:bg-white/10 rounded-lg transition-colors flex items-center justify-center"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Text Input */}
        <textarea
          ref={textareaRef}
          value={message}
          onChange={handleTyping}
          onKeyDown={handleKeyDown}
          placeholder={isRecording ? "Recording voice message..." : "Type a message..."}
          disabled={disabled || isRecording}
          rows={1}
          className="max-h-32 flex-1 resize-none rounded-2xl border border-white/[0.06] bg-white/[0.03] px-5 py-3.5 text-[15px] text-white placeholder:text-neutral-500 focus:border-cyan-500/40 focus:outline-none transition-colors shadow-inner leading-relaxed"
        />
        
        {/* Send Button */}
        <button
          onClick={handleSend}
          disabled={(!message.trim() && !selectedFile) || disabled || isRecording || uploading}
          className={`mb-1.5 p-3.5 rounded-2xl transition-all duration-200 shadow-sm outline-none flex items-center justify-center ${
            (message.trim() || selectedFile) && !disabled && !isRecording && !uploading
              ? 'bg-cyan-600 text-[#050506] hover:bg-cyan-500 hover:shadow-cyan-500/10 hover:-translate-y-0.5 active:translate-y-0 active:scale-95'
              : 'cursor-not-allowed bg-white/[0.04] text-neutral-600'
          }`}
        >
          {uploading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Send className="h-5 w-5 ml-[-2px] mt-[1px]" />
          )}
        </button>
      </div>
      
      {/* Hidden File Inputs */}
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFileChange(e, 'image')}
      />
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        onChange={(e) => handleFileChange(e, 'file')}
      />
      
      {/* Typing indicator hint */}
      {isTyping && !isRecording && (
        <div className="mt-2 ml-2 text-xs font-medium text-cyan-500/80">
          Typing...
        </div>
      )}
    </div>
  );
}