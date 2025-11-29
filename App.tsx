import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Users, 
  BarChart3, 
  Settings, 
  Bot, 
  Bell, 
  Search, 
  MoreVertical, 
  Paperclip, 
  Send, 
  Smile, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Filter,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  LogOut,
  Menu,
  X,
  ChevronDown,
  Edit3,
  Trash2, 
  ThumbsUp,
  ThumbsDown,
  HelpCircle,
  Sparkles,
  Loader2,
  RefreshCw,
  Briefcase,
  Mail,
  User,
  Save,
  RotateCcw,
  Plug,
  Key,
  ShieldCheck,
  Calendar,
  Moon,
  Sun,
  BookOpen,
  Camera,
  Lock,
  Upload,
  Download,
  Ban,
  EyeOff
} from 'lucide-react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

// --- Types ---

type ViewState = 'login' | 'dashboard' | 'chat' | 'leads' | 'config' | 'help' | 'profile';

interface Lead {
  id: number;
  name: string;
  company: string;
  phone: string;
  email?: string;
  stage: 'Novo' | 'Negociação' | 'Qualificado' | 'Contatado' | 'Perdido';
  progress: number; // Calculado pela IA
  lastContact: string; // Última interação do sistema
  createdAt: string; // Data de cadastro
}

interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'agent' | 'system';
  timestamp: string;
  isAiGenerated?: boolean;
}

interface Chat {
  id: number;
  name: string;
  avatar: string;
  phone: string;
  lastMessage: string;
  time: string;
  unreadCount: number;
  status: 'read' | 'unread' | 'awaiting_ai' | 'new';
  tags: string[];
  sentiment: 'positive' | 'neutral' | 'negative';
  probability: number;
}

interface ApiKeys {
  openai: string;
  google: string;
}

interface EvolutionConfig {
  baseUrl: string; // URL base da Evolution API (ex: https://api.evolution.com.br)
  apiKey: string; // API Key para autenticação
  instanceName: string; // Nome da instância do WhatsApp
  webhookUrl?: string; // URL para receber webhooks (opcional)
  qrCode?: string; // QR Code para conexão
  connectionStatus?: 'disconnected' | 'connecting' | 'connected' | 'open'; // Status da conexão
}

interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'alert' | 'success';
}

interface UserProfileData {
  name: string;
  email: string;
  role: string;
  company: string;
  avatar?: string;
}

interface FunnelStage {
  id: string;
  name: string;
  criteria: string;
}

// --- Initial Data (Empty - Ready for API Integration) ---

const initialLeads: Lead[] = [];

const initialChats: Chat[] = [];

const initialMessagesData: Record<number, ChatMessage[]> = {};

const initialNotifications: Notification[] = [];

const initialStages: FunnelStage[] = [];

// --- Components ---

const Dashboard: React.FC = () => {
  const [timeRange, setTimeRange] = useState("Últimos 7 dias");
  const [customStartDate, setCustomStartDate] = useState("");
  const [customEndDate, setCustomEndDate] = useState("");
  const [data, setData] = useState<Array<{ name: string; leads: number }>>([]);
  
  // Stats state (empty - ready for API integration)
  const [stats, setStats] = useState({
    leads: { value: "0", change: "0%" },
    active: { value: "0", change: "0%" },
    conversion: { value: "0%", change: "0%" },
    qualified: { value: "0", change: "0%" }
  });

  // Funnel data (empty - ready for API integration)
  const [funnelData, setFunnelData] = useState<Array<{ label: string; count: number; color: string; percent: number }>>([]);

  useEffect(() => {
    // TODO: Fetch data from API based on timeRange, customStartDate, customEndDate
    // For now, keep data empty
    setData([]);
    setStats({
      leads: { value: "0", change: "0%" },
      active: { value: "0", change: "0%" },
      conversion: { value: "0%", change: "0%" },
      qualified: { value: "0", change: "0%" }
    });
    setFunnelData([]);
  }, [timeRange, customStartDate, customEndDate]);

  const StatCard = ({ title, value, change, isPositive }: { title: string, value: string, change: string, isPositive: boolean }) => (
    <div className="bg-white dark:bg-bg-card-dark p-6 rounded-xl border border-gray-200 dark:border-gray-800 transition-all hover:shadow-lg hover:shadow-primary/5">
      <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">{title}</p>
      <div className="flex items-end justify-between">
        <h3 className="text-3xl font-bold text-gray-900 dark:text-white">{value}</h3>
        <div className={`flex items-center gap-1 text-sm font-medium ${isPositive ? 'text-success' : 'text-danger'}`}>
          {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
          {change}
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard de Performance</h2>
        <div className="flex flex-wrap items-center gap-2">
           <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 text-sm rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-primary"
           >
             <option>Últimos 7 dias</option>
             <option>Este Mês</option>
             <option>Este Ano</option>
             <option>Personalizado</option>
           </select>

           {timeRange === 'Personalizado' && (
             <div className="flex items-center gap-2 animate-in fade-in slide-in-from-left-4 duration-300">
                <div className="relative">
                  <input 
                    type="date" 
                    value={customStartDate}
                    onChange={(e) => setCustomStartDate(e.target.value)}
                    className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 text-sm rounded-lg p-2 pl-2 outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <span className="text-gray-400">-</span>
                <div className="relative">
                  <input 
                    type="date"
                    value={customEndDate}
                    onChange={(e) => setCustomEndDate(e.target.value)}
                    className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 text-sm rounded-lg p-2 pl-2 outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
             </div>
           )}

           <button className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
             <BarChart3 className="w-4 h-4" /> Relatório Completo
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Novos Leads" value={stats.leads.value} change={stats.leads.change} isPositive={stats.leads.change.startsWith('+')} />
        <StatCard title="Conversas Ativas" value={stats.active.value} change={stats.active.change} isPositive={stats.active.change.startsWith('+')} />
        <StatCard title="Taxa de Conversão" value={stats.conversion.value} change={stats.conversion.change} isPositive={stats.conversion.change.startsWith('+')} />
        <StatCard title="Leads Qualificados" value={stats.qualified.value} change={stats.qualified.change} isPositive={stats.qualified.change.startsWith('+')} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-white dark:bg-bg-card-dark p-6 rounded-xl border border-gray-200 dark:border-gray-800">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Evolução de Leads</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Novos contatos: {timeRange === 'Personalizado' ? 'Período Personalizado' : timeRange}</p>
            </div>
            <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
              <BarChart3 className="w-5 h-5 text-gray-500" />
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#137fec" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#137fec" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                />
                <Area type="monotone" dataKey="leads" stroke="#137fec" strokeWidth={3} fillOpacity={1} fill="url(#colorLeads)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Visual Funnel Section */}
        <div className="bg-white dark:bg-bg-card-dark p-6 rounded-xl border border-gray-200 dark:border-gray-800 flex flex-col">
          <div className="flex justify-between items-center mb-6">
             <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Funil de Vendas</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Conversão por etapa</p>
            </div>
            <Filter className="w-5 h-5 text-gray-400" />
          </div>

          <div className="flex flex-col gap-2 flex-1 justify-center items-center py-4">
            {funnelData.length === 0 ? (
              <div className="text-center text-gray-500 dark:text-gray-400 py-8">
                <p className="text-sm">Nenhum dado do funil disponível</p>
                <p className="text-xs mt-1">Os dados serão carregados quando houver leads cadastrados</p>
              </div>
            ) : (
              funnelData.map((item, idx) => (
                <div key={idx} className="w-full flex flex-col items-center group relative">
                  <div 
                    className={`h-12 ${item.color} rounded-lg flex items-center justify-between px-4 text-white font-medium shadow-sm transition-transform group-hover:scale-[1.02]`}
                    style={{ 
                      width: `${item.percent}%`,
                      minWidth: '200px'
                    }}
                  >
                    <span className="text-sm whitespace-nowrap">{item.label}</span>
                    <span className="font-bold">{item.count}</span>
                  </div>
                  {idx < funnelData.length - 1 && (
                     <div className="h-4 w-0.5 bg-gray-200 dark:bg-gray-700 my-0.5"></div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ChatInterface: React.FC<{
  evolutionConfig?: EvolutionConfig;
  onUpdateLeads?: (leads: Lead[]) => void;
  leads?: Lead[];
}> = ({ evolutionConfig, onUpdateLeads, leads = [] }) => {
  const [activeChatId, setActiveChatId] = useState<number | null>(null);
  const [messages, setMessages] = useState<Record<number, ChatMessage[]>>(initialMessagesData);
  const [chats, setChats] = useState<Chat[]>(initialChats);
  const [inputText, setInputText] = useState("");
  const [filter, setFilter] = useState<'all' | 'unread' | 'awaiting_ai' | 'new'>('all');
  
  // Chat internal search & settings
  const [showChatSearch, setShowChatSearch] = useState(false);
  const [chatSearchTerm, setChatSearchTerm] = useState("");
  const [showChatMenu, setShowChatMenu] = useState(false);

  // AI Suggestions State
  const [isGenerating, setIsGenerating] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, activeChatId, showSuggestions]);

  // Reset chat specific states when switching chat
  useEffect(() => {
    setSuggestions([]);
    setShowSuggestions(false);
    setShowChatSearch(false);
    setChatSearchTerm("");
    setShowChatMenu(false);
  }, [activeChatId]);

  // Função para normalizar URL (adicionar protocolo se necessário)
  const normalizeUrl = (url: string): string => {
    let normalized = url.trim();
    // Se não começar com http:// ou https://, adicionar https://
    if (!normalized.match(/^https?:\/\//)) {
      normalized = `https://${normalized}`;
    }
    // Remover barra final
    return normalized.replace(/\/+$/, '');
  };

  // Função para buscar mensagens da Evolution API
  const fetchMessagesFromEvolution = React.useCallback(async () => {
    if (!evolutionConfig || !evolutionConfig.instanceName || !evolutionConfig.apiKey || !evolutionConfig.baseUrl) {
      return;
    }

    const status = evolutionConfig.connectionStatus?.toLowerCase() || '';
    const isConnected = status === 'connected' || status === 'open' || status === 'ready' || status === 'started';
    
    if (!isConnected) {
      return;
    }

    try {
      const baseUrl = normalizeUrl(evolutionConfig.baseUrl);
      // Tentar diferentes endpoints possíveis da Evolution API
      let response = await fetch(`${baseUrl}/chat/fetchMessages/${evolutionConfig.instanceName}`, {
        method: 'GET',
        headers: {
          'apikey': evolutionConfig.apiKey
        }
      });

      // Se não funcionar, tentar endpoint alternativo
      if (!response.ok) {
        response = await fetch(`${baseUrl}/message/fetchMessages/${evolutionConfig.instanceName}`, {
          method: 'GET',
          headers: {
            'apikey': evolutionConfig.apiKey
          }
        });
      }

      if (response.ok) {
        const data = await response.json();
        const messagesList = Array.isArray(data) ? data : (data.messages || data.data || []);
        
        // Processar cada mensagem
        messagesList.forEach((msg: any) => {
          const phoneNumber = msg.key?.remoteJid?.replace('@s.whatsapp.net', '') || 
                             msg.from?.replace('@s.whatsapp.net', '') || 
                             msg.phone || '';
          
          if (!phoneNumber) return;

          // Obter nome do contato (pode vir de msg.pushName, msg.name, etc)
          const contactName = msg.pushName || msg.name || msg.contactName || `+${phoneNumber}`;
          
          // Criar ID único para o chat baseado no telefone
          const chatId = parseInt(phoneNumber.replace(/\D/g, '').slice(-10)) || Math.abs(phoneNumber.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0));
          
          // Extrair texto da mensagem
          let messageText = '';
          if (msg.message?.conversation) {
            messageText = msg.message.conversation;
          } else if (msg.message?.extendedTextMessage?.text) {
            messageText = msg.message.extendedTextMessage.text;
          } else if (msg.body) {
            messageText = msg.body;
          } else if (typeof msg.message === 'string') {
            messageText = msg.message;
          }

          if (!messageText) return;

          // Verificar se já existe chat para este número
          const existingChat = chats.find(c => c.phone === phoneNumber || c.id === chatId);
          
          // Criar mensagem no formato do sistema
          const chatMessage: ChatMessage = {
            id: msg.key?.id || msg.id || `${chatId}-${Date.now()}`,
            text: messageText,
            sender: 'user',
            timestamp: msg.messageTimestamp ? new Date(msg.messageTimestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };

          // Adicionar mensagem
          setMessages(prev => {
            const existingMessages = prev[chatId] || [];
            // Verificar se mensagem já existe (evitar duplicatas)
            if (existingMessages.find(m => m.id === chatMessage.id)) {
              return prev;
            }
            return {
              ...prev,
              [chatId]: [...existingMessages, chatMessage]
            };
          });

          // Criar ou atualizar chat
          if (!existingChat) {
            const newChat: Chat = {
              id: chatId,
              name: contactName,
              avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(contactName)}&background=random`,
              phone: phoneNumber,
              lastMessage: messageText,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              unreadCount: 1,
              status: 'new',
              tags: [],
              sentiment: 'neutral',
              probability: 0
            };
            setChats(prev => {
              // Verificar se já existe
              if (prev.find(c => c.id === chatId || c.phone === phoneNumber)) {
                return prev.map(c => 
                  (c.id === chatId || c.phone === phoneNumber) 
                    ? { ...c, lastMessage: messageText, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), unreadCount: c.unreadCount + 1, status: 'new' as const }
                    : c
                );
              }
              return [newChat, ...prev];
            });

            // Criar lead se não existir
            if (onUpdateLeads) {
              const existingLead = leads.find(l => l.phone === phoneNumber);
              if (!existingLead) {
                const newLead: Lead = {
                  id: Date.now(),
                  name: contactName,
                  company: '',
                  phone: phoneNumber,
                  stage: 'Novo',
                  progress: 0,
                  lastContact: new Date().toISOString(),
                  createdAt: new Date().toISOString()
                };
                onUpdateLeads([...leads, newLead]);
              } else {
                // Atualizar último contato do lead
                onUpdateLeads(leads.map(l => 
                  l.phone === phoneNumber 
                    ? { ...l, lastContact: new Date().toISOString() }
                    : l
                ));
              }
            }
          } else {
            // Atualizar chat existente
            setChats(prev => prev.map(c => 
              (c.id === chatId || c.phone === phoneNumber)
                ? { ...c, lastMessage: messageText, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), unreadCount: c.id === activeChatId ? 0 : c.unreadCount + 1 }
                : c
            ));

            // Atualizar último contato do lead
            if (onUpdateLeads) {
              const existingLead = leads.find(l => l.phone === phoneNumber);
              if (existingLead) {
                onUpdateLeads(leads.map(l => 
                  l.phone === phoneNumber 
                    ? { ...l, lastContact: new Date().toISOString() }
                    : l
                ));
              }
            }
          }
        });
      }
    } catch (error) {
      console.error('Erro ao buscar mensagens da Evolution API:', error);
    }
  }, [evolutionConfig, chats, leads, onUpdateLeads, activeChatId, setMessages, setChats]);

  // Polling para buscar mensagens periodicamente
  useEffect(() => {
    if (!evolutionConfig || !evolutionConfig.instanceName) {
      return;
    }
    
    const status = evolutionConfig.connectionStatus?.toLowerCase() || '';
    const isConnected = status === 'connected' || status === 'open' || status === 'ready' || status === 'started';
    
    if (!isConnected) {
      return;
    }

    // Buscar imediatamente
    fetchMessagesFromEvolution();

    // Configurar polling a cada 5 segundos
    const interval = setInterval(() => {
      fetchMessagesFromEvolution();
    }, 5000);

    return () => clearInterval(interval);
  }, [fetchMessagesFromEvolution, evolutionConfig?.instanceName, evolutionConfig?.connectionStatus]);

  const activeChat = chats.find(c => c.id === activeChatId);
  
  let activeMessages = activeChatId ? messages[activeChatId] || [] : [];
  if (chatSearchTerm) {
    activeMessages = activeMessages.filter(msg => msg.text.toLowerCase().includes(chatSearchTerm.toLowerCase()));
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activeChatId) return;

    const activeChat = chats.find(c => c.id === activeChatId);
    if (!activeChat) return;

    const messageText = inputText;
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      text: messageText,
      sender: 'agent',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    // Adicionar mensagem localmente imediatamente
    setMessages(prev => ({
      ...prev,
      [activeChatId]: [...(prev[activeChatId] || []), newMessage]
    }));
    setInputText("");
    
    // Update last message in chat list
    setChats(prev => prev.map(c => c.id === activeChatId ? {
      ...c, 
      lastMessage: messageText,
      time: 'Agora'
    } : c));

    // Enviar mensagem via Evolution API se configurado
    if (evolutionConfig && evolutionConfig.instanceName && evolutionConfig.apiKey && evolutionConfig.baseUrl && activeChat.phone) {
      // Verificar se a instância está conectada antes de enviar
      const status = evolutionConfig.connectionStatus?.toLowerCase() || '';
      const isConnected = status === 'open' || status === 'connected' || status === 'ready' || status === 'started';
      
      if (!isConnected) {
        alert('A instância não está conectada. Aguarde a conexão ser estabelecida antes de enviar mensagens.');
        return;
      }
      
      try {
        const baseUrl = normalizeUrl(evolutionConfig.baseUrl);
        let phoneNumber = activeChat.phone.replace(/\D/g, ''); // Remove caracteres não numéricos
        
        // Remover @s.whatsapp.net se já estiver presente
        phoneNumber = phoneNumber.replace('@s.whatsapp.net', '');
        
        console.log('📤 Enviando mensagem:', {
          instanceName: evolutionConfig.instanceName,
          phoneNumber: phoneNumber,
          message: messageText.substring(0, 50) + '...'
        });
        
        // Tentar primeiro com número limpo (sem @s.whatsapp.net)
        let response = await fetch(`${baseUrl}/message/sendText/${evolutionConfig.instanceName}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': evolutionConfig.apiKey
          },
          body: JSON.stringify({
            number: phoneNumber,
            text: messageText
          })
        });

        // Se falhar, tentar com formato completo
        if (!response.ok) {
          console.log('Tentando com formato completo do número...');
          response = await fetch(`${baseUrl}/message/sendText/${evolutionConfig.instanceName}`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'apikey': evolutionConfig.apiKey
            },
            body: JSON.stringify({
              number: `${phoneNumber}@s.whatsapp.net`,
              text: messageText
            })
          });
        }

        if (response.ok) {
          const responseData = await response.json();
          console.log('✅ Mensagem enviada com sucesso:', responseData);
        } else {
          const errorText = await response.text();
          console.error('❌ Erro ao enviar mensagem via Evolution API:', {
            status: response.status,
            statusText: response.statusText,
            error: errorText
          });
          alert(`Erro ao enviar mensagem: ${response.status} ${response.statusText}\n\nVerifique o console para mais detalhes.`);
        }
      } catch (error: any) {
        console.error('❌ Erro ao enviar mensagem:', error);
        alert(`Erro ao enviar mensagem: ${error.message || 'Erro desconhecido'}`);
      }
    }
  };

  // New function to handle suggestion clicking
  const handleSendSuggestion = (text: string) => {
    if (!activeChatId) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      text: text,
      sender: 'agent',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isAiGenerated: true // Set flag for badge
    };

    setMessages(prev => ({
      ...prev,
      [activeChatId]: [...(prev[activeChatId] || []), newMessage]
    }));
    
    // Update last message in chat list
    setChats(prev => prev.map(c => c.id === activeChatId ? {
      ...c, 
      lastMessage: text,
      time: 'Agora'
    } : c));

    // Clear and hide suggestions
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const handleGenerateSuggestions = async () => {
    if (!activeChatId) return;
    setIsGenerating(true);
    
    try {
      // TODO: Integrate with AI API to generate real suggestions
      // For now, return empty suggestions
      setSuggestions([]);
      setShowSuggestions(false);
    } catch (error) {
      console.error('Error generating suggestions:', error);
      setSuggestions([]);
    } finally {
      setIsGenerating(false);
    }
  };

  const filteredChats = chats.filter(c => {
    if (filter === 'all') return true;
    if (filter === 'unread') return c.status === 'unread';
    if (filter === 'awaiting_ai') return c.status === 'awaiting_ai';
    if (filter === 'new') return c.status === 'new';
    return true;
  });

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Chat List */}
      <div className="w-full md:w-80 lg:w-96 border-r border-gray-200 dark:border-gray-800 flex flex-col bg-white dark:bg-bg-dark">
        <div className="p-4 border-b border-gray-200 dark:border-gray-800">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Buscar conversas..." 
              className="w-full bg-gray-100 dark:bg-gray-800 rounded-lg pl-10 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/50 text-gray-900 dark:text-white"
            />
          </div>
          <div className="flex gap-2 mt-4 overflow-x-auto pb-2 scrollbar-hide">
            {[
              { id: 'all', label: 'Todos' },
              { id: 'unread', label: 'Não Lidos' },
              { id: 'awaiting_ai', label: 'Aguardando' },
              { id: 'new', label: 'Novos' }
            ].map(f => (
              <button 
                key={f.id} 
                onClick={() => setFilter(f.id as any)}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  filter === f.id 
                  ? 'bg-primary text-white' 
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {filteredChats.map(chat => (
            <div 
              key={chat.id}
              onClick={() => setActiveChatId(chat.id)}
              className={`p-4 border-b border-gray-100 dark:border-gray-800 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${activeChatId === chat.id ? 'bg-blue-50 dark:bg-blue-900/10' : ''}`}
            >
              <div className="flex gap-3">
                <div className="relative">
                  <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full object-cover" />
                  {chat.status === 'unread' && <div className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white dark:border-bg-dark"></div>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h3 className={`font-semibold text-sm truncate ${activeChatId === chat.id ? 'text-primary' : 'text-gray-900 dark:text-white'}`}>{chat.name}</h3>
                    <span className="text-xs text-gray-400 whitespace-nowrap">{chat.time}</span>
                  </div>
                  <p className="text-xs text-gray-500 truncate mt-1">{chat.lastMessage}</p>
                  <div className="flex gap-1 mt-2">
                    {chat.tags.map(tag => (
                      <span key={tag} className="px-2 py-0.5 rounded text-[10px] bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      {activeChat ? (
        <div className="hidden md:flex flex-1 flex-col bg-[#efeae2] dark:bg-[#0b141a] relative">
           <div className="absolute inset-0 opacity-5 dark:opacity-5 pattern-dots pointer-events-none"></div>
           
           {/* Chat Header */}
           <div className="h-16 px-6 bg-white dark:bg-bg-card-dark border-b border-gray-200 dark:border-gray-800 flex items-center justify-between z-10 relative">
             <div className="flex items-center gap-3">
               <img src={activeChat.avatar} className="w-10 h-10 rounded-full" alt="" />
               <div>
                 <h3 className="font-bold text-gray-900 dark:text-white">{activeChat.name}</h3>
                 <span className="text-xs text-green-500 flex items-center gap-1">
                   <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div> Online
                 </span>
               </div>
             </div>
             
             {/* Chat Search Input */}
             {showChatSearch ? (
               <div className="flex-1 max-w-md mx-4 animate-in fade-in slide-in-from-top-2">
                  <div className="relative">
                    <input 
                      autoFocus
                      type="text"
                      value={chatSearchTerm}
                      onChange={(e) => setChatSearchTerm(e.target.value)}
                      placeholder="Buscar nesta conversa..."
                      className="w-full bg-gray-100 dark:bg-gray-800 rounded-lg pl-4 pr-10 py-2 text-sm outline-none border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white"
                    />
                    <button 
                      onClick={() => { setShowChatSearch(false); setChatSearchTerm(""); }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
               </div>
             ) : (
                <div className="flex-1"></div>
             )}

             <div className="flex items-center gap-4">
                <div className="text-right hidden lg:block">
                  <p className="text-xs text-gray-500">Probabilidade de Venda</p>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500" style={{ width: `${activeChat.probability}%` }}></div>
                    </div>
                    <span className="text-sm font-bold text-gray-900 dark:text-white">{activeChat.probability}%</span>
                  </div>
                </div>
                <div className="h-8 w-px bg-gray-200 dark:bg-gray-700 mx-2"></div>
                
                <button 
                  onClick={() => setShowChatSearch(!showChatSearch)}
                  className={`p-2 rounded-full transition-colors ${showChatSearch ? 'bg-primary/10 text-primary' : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500'}`}
                >
                  <Search className="w-5 h-5" />
                </button>
                
                <div className="relative">
                  <button 
                    onClick={() => setShowChatMenu(!showChatMenu)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full text-gray-500"
                  >
                    <MoreVertical className="w-5 h-5" />
                  </button>
                  
                  {showChatMenu && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setShowChatMenu(false)}></div>
                      <div className="absolute right-0 top-12 w-48 bg-white dark:bg-bg-card-dark rounded-xl shadow-xl border border-gray-200 dark:border-gray-800 z-20 py-1">
                        <button className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center gap-2">
                          <Trash2 className="w-4 h-4" /> Limpar conversa
                        </button>
                        <button className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center gap-2">
                          <Download className="w-4 h-4" /> Exportar chat
                        </button>
                        <div className="border-t border-gray-100 dark:border-gray-800 my-1"></div>
                        <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 flex items-center gap-2">
                          <Ban className="w-4 h-4" /> Bloquear contato
                        </button>
                      </div>
                    </>
                  )}
                </div>
             </div>
           </div>

           {/* Messages */}
           <div className="flex-1 overflow-y-auto p-6 space-y-4">
             {activeMessages.map((msg) => (
               <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-start' : 'justify-end'}`}>
                 <div className={`max-w-[70%] rounded-lg p-3 relative shadow-sm ${
                   msg.sender === 'agent' 
                     ? 'bg-green-100 dark:bg-green-900/30 text-gray-900 dark:text-gray-100 rounded-tr-none' 
                     : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-tl-none'
                 }`}>
                   {msg.isAiGenerated && (
                     <div className="flex items-center gap-1 text-[10px] text-primary font-bold mb-1 opacity-80">
                       <Sparkles className="w-3 h-3" /> Sugestão IA
                     </div>
                   )}
                   <p className="text-sm leading-relaxed">{msg.text}</p>
                   <span className="text-[10px] text-gray-500 dark:text-gray-400 block text-right mt-1">{msg.timestamp}</span>
                 </div>
               </div>
             ))}
             
             {/* Suggestions Panel */}
             {showSuggestions && (
                <div className="mx-4 mb-2 p-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur rounded-xl border border-purple-200 dark:border-purple-900/50 shadow-lg animate-in slide-in-from-bottom-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-bold text-purple-600 dark:text-purple-400 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Sugestões da IA
                    </p>
                    <button onClick={() => setShowSuggestions(false)} className="text-gray-400 hover:text-gray-600">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="flex flex-col gap-2">
                    {suggestions.map((sug, i) => (
                      <button 
                        key={i}
                        onClick={() => handleSendSuggestion(sug)}
                        className="text-left text-sm p-2 rounded-lg bg-purple-50 dark:bg-purple-900/20 text-gray-700 dark:text-gray-200 hover:bg-purple-100 dark:hover:bg-purple-900/40 transition-colors border border-transparent hover:border-purple-200"
                      >
                        {sug}
                      </button>
                    ))}
                  </div>
                </div>
             )}
             
             <div ref={messagesEndRef} />
           </div>

           {/* Input */}
           <div className="p-4 bg-white dark:bg-bg-card-dark border-t border-gray-200 dark:border-gray-800 z-10">
             <form onSubmit={handleSendMessage} className="flex gap-2 items-end">
               <button type="button" className="p-3 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
                 <Plus className="w-6 h-6" />
               </button>
               <div className="flex-1 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center p-2 border border-transparent focus-within:border-primary/30 transition-colors">
                  <button type="button" className="p-2 text-gray-400 hover:text-gray-600"><Smile className="w-6 h-6" /></button>
                  <input 
                    type="text" 
                    value={inputText}
                    onChange={e => setInputText(e.target.value)}
                    placeholder="Digite uma mensagem..."
                    className="flex-1 bg-transparent border-none outline-none text-sm px-2 text-gray-900 dark:text-white placeholder:text-gray-500"
                  />
                  <button type="button" className="p-2 text-gray-400 hover:text-gray-600"><Paperclip className="w-5 h-5" /></button>
               </div>
               
               {inputText.trim() ? (
                 <button type="submit" className="p-3 bg-primary hover:bg-primary-dark text-white rounded-full shadow-lg transition-transform hover:scale-105">
                   <Send className="w-5 h-5" />
                 </button>
               ) : (
                  <button 
                    type="button" 
                    onClick={handleGenerateSuggestions}
                    disabled={isGenerating}
                    className="p-3 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full hover:bg-purple-200 dark:hover:bg-purple-900/50 transition-colors relative"
                  >
                    {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                  </button>
               )}
             </form>
           </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center bg-[#efeae2] dark:bg-[#0b141a] text-gray-500">
           <MessageSquare className="w-16 h-16 opacity-20 mb-4" />
           <p>Selecione uma conversa para começar</p>
        </div>
      )}
    </div>
  );
};

// Lead Modal Component
const LeadModal: React.FC<{
  lead: Lead | null;
  onSave: (lead: Omit<Lead, 'id'>) => void;
  onClose: () => void;
}> = ({ lead, onSave, onClose }) => {
  // Função para formatar telefone: (44) 9999-9999
  const formatPhone = (value: string) => {
    // Remove tudo que não é número
    const numbers = value.replace(/\D/g, '');
    
    // Limita a 11 dígitos (DDD + número)
    const limitedNumbers = numbers.slice(0, 11);
    
    // Formata: (XX) XXXX-XXXX ou (XX) XXXXX-XXXX
    if (limitedNumbers.length <= 2) {
      return limitedNumbers ? `(${limitedNumbers}` : '';
    } else if (limitedNumbers.length <= 6) {
      return `(${limitedNumbers.slice(0, 2)}) ${limitedNumbers.slice(2)}`;
    } else if (limitedNumbers.length <= 10) {
      return `(${limitedNumbers.slice(0, 2)}) ${limitedNumbers.slice(2, 6)}-${limitedNumbers.slice(6)}`;
    } else {
      return `(${limitedNumbers.slice(0, 2)}) ${limitedNumbers.slice(2, 7)}-${limitedNumbers.slice(7)}`;
    }
  };

  const [formData, setFormData] = useState<Omit<Lead, 'id' | 'progress' | 'lastContact' | 'createdAt'>>({
    name: lead?.name || '',
    company: lead?.company || '',
    phone: lead?.phone ? formatPhone(lead.phone) : '', // Formata telefone ao carregar
    email: lead?.email || '',
    stage: lead?.stage || 'Novo',
  });

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setFormData({ ...formData, phone: formatted });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim() && formData.company.trim() && formData.phone.trim()) {
      // Remove formatação do telefone para salvar apenas números
      const phoneNumbers = formData.phone.replace(/\D/g, '');
      
      const leadData: Omit<Lead, 'id'> = {
        ...formData,
        phone: phoneNumbers, // Salva apenas números
        progress: lead?.progress || 0, // Mantém score existente ou 0
        lastContact: lead?.lastContact || 'Nunca', // Mantém último contato existente ou 'Nunca'
        createdAt: lead?.createdAt || new Date().toISOString(), // Data de cadastro
      };
      onSave(leadData);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-bg-card-dark w-full max-w-2xl rounded-xl shadow-2xl border border-gray-200 dark:border-gray-800 max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center sticky top-0 bg-white dark:bg-bg-card-dark z-10">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            {lead ? 'Editar Lead' : 'Novo Lead'}
          </h3>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Nome *</span>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full rounded-lg bg-gray-50 dark:bg-bg-dark border border-gray-300 dark:border-gray-700 p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none text-gray-900 dark:text-white"
                placeholder="Nome completo"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Empresa *</span>
              <input
                type="text"
                required
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full rounded-lg bg-gray-50 dark:bg-bg-dark border border-gray-300 dark:border-gray-700 p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none text-gray-900 dark:text-white"
                placeholder="Nome da empresa"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Telefone *</span>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={handlePhoneChange}
                onKeyDown={(e) => {
                  // Permite apenas números, backspace, delete, tab, escape, enter
                  if (!/[0-9\b\t\Escape\n]/.test(e.key) && !['Backspace', 'Delete', 'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
                    e.preventDefault();
                  }
                }}
                className="w-full rounded-lg bg-gray-50 dark:bg-bg-dark border border-gray-300 dark:border-gray-700 p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none text-gray-900 dark:text-white"
                placeholder="(44) 99999-9999"
                maxLength={15}
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Email</span>
              <input
                type="email"
                value={formData.email || ''}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full rounded-lg bg-gray-50 dark:bg-bg-dark border border-gray-300 dark:border-gray-700 p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none text-gray-900 dark:text-white"
                placeholder="email@exemplo.com"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Status</span>
              <select
                value={formData.stage}
                onChange={(e) => setFormData({ ...formData, stage: e.target.value as Lead['stage'] })}
                className="w-full rounded-lg bg-gray-50 dark:bg-bg-dark border border-gray-300 dark:border-gray-700 p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none text-gray-900 dark:text-white"
              >
                <option value="Novo">Novo</option>
                <option value="Contatado">Contatado</option>
                <option value="Qualificado">Qualificado</option>
                <option value="Negociação">Negociação</option>
                <option value="Perdido">Perdido</option>
              </select>
            </label>
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-gray-200 dark:border-gray-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" /> {lead ? 'Salvar Alterações' : 'Criar Lead'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const LeadManager: React.FC<{ leads: Lead[]; setLeads: (leads: Lead[]) => void; onNavigateToChat: () => void }> = ({ leads, setLeads, onNavigateToChat }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [showNewLeadModal, setShowNewLeadModal] = useState(false);
  const [showEditLeadModal, setShowEditLeadModal] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [filterStage, setFilterStage] = useState<string>('all');
  const [filterMinScore, setFilterMinScore] = useState<number>(0);

  // Load leads from localStorage on mount
  useEffect(() => {
    try {
      const savedLeads = localStorage.getItem('leadboost_leads');
      if (savedLeads) {
        const parsedLeads = JSON.parse(savedLeads);
        if (parsedLeads.length > 0 && leads.length === 0) {
          setLeads(parsedLeads);
        }
      }
    } catch (error) {
      console.error('Erro ao carregar leads:', error);
    }
  }, []);

  // Save leads to localStorage whenever they change
  useEffect(() => {
    if (leads.length > 0 || localStorage.getItem('leadboost_leads')) {
      localStorage.setItem('leadboost_leads', JSON.stringify(leads));
    }
  }, [leads]);

  // Filter and search leads
  const filteredLeads = leads.filter(lead => {
    const matchesSearch = searchTerm === '' || 
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.phone.includes(searchTerm);
    
    const matchesStage = filterStage === 'all' || lead.stage === filterStage;
    const matchesScore = lead.progress >= filterMinScore;

    return matchesSearch && matchesStage && matchesScore;
  });

  const handleNewLead = () => {
    setEditingLead(null);
    setShowNewLeadModal(true);
  };

  const handleEditLead = (lead: Lead) => {
    setEditingLead(lead);
    setShowEditLeadModal(true);
  };

  const handleDeleteLead = (leadId: number) => {
    if (window.confirm('Tem certeza que deseja remover este lead?')) {
      setLeads(leads.filter(l => l.id !== leadId));
    }
  };

  const handleSaveLead = (leadData: Omit<Lead, 'id'>) => {
    if (editingLead) {
      // Edit existing lead - mantém createdAt original e atualiza lastContact
      const updatedLead: Lead = {
        ...leadData,
        id: editingLead.id,
        createdAt: editingLead.createdAt, // Mantém data de cadastro original
        lastContact: new Date().toLocaleString('pt-BR'), // Atualiza último contato
      };
      setLeads(leads.map(l => l.id === editingLead.id ? updatedLead : l));
      setShowEditLeadModal(false);
    } else {
      // Create new lead - define createdAt e valores padrão
      const newLead: Lead = {
        ...leadData,
        id: Date.now(),
        createdAt: new Date().toISOString(), // Data de cadastro
        progress: 0, // Score inicial (será calculado pela IA)
        lastContact: 'Nunca', // Último contato inicial
      };
      setLeads([...leads, newLead]);
      setShowNewLeadModal(false);
    }
    setEditingLead(null);
  };

  // Função para formatar telefone para exibição: (44) 99999-9999
  const formatPhoneForDisplay = (phone: string) => {
    const numbers = phone.replace(/\D/g, '');
    if (numbers.length === 10) {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(6)}`;
    } else if (numbers.length === 11) {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7)}`;
    }
    return phone; // Retorna original se não tiver formato esperado
  };

  const handleExport = () => {
    const csvHeaders = ['Nome', 'Empresa', 'Telefone', 'Email', 'Status', 'Score', 'Último Contato', 'Data de Cadastro'];
    const csvRows = filteredLeads.map(lead => [
      lead.name,
      lead.company,
      formatPhoneForDisplay(lead.phone),
      lead.email || '',
      lead.stage,
      `${lead.progress}%`,
      lead.lastContact,
      lead.createdAt ? new Date(lead.createdAt).toLocaleDateString('pt-BR') : ''
    ]);

    const csvContent = [
      csvHeaders.join(','),
      ...csvRows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `leads_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleResetFilters = () => {
    setFilterStage('all');
    setFilterMinScore(0);
    setSearchTerm('');
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-900 dark:text-white">Gerenciar Leads</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Acompanhe e qualifique seus potenciais clientes.</p>
        </div>
        <button 
          onClick={handleNewLead}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-colors"
        >
          <Plus className="w-5 h-5" /> Novo Lead
        </button>
      </div>

      <div className="bg-white dark:bg-bg-card-dark rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Buscar por nome, empresa ou telefone..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary/50 text-gray-900 dark:text-white"
            />
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-3 py-2 border rounded-lg text-sm font-medium transition-colors ${
                showFilters || filterStage !== 'all' || filterMinScore > 0
                  ? 'bg-primary/10 border-primary text-primary dark:bg-primary/20'
                  : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              <Filter className="w-4 h-4" /> Filtros
            </button>
            <button 
              onClick={handleExport}
              disabled={filteredLeads.length === 0}
              className="flex items-center gap-2 px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowDownRight className="w-4 h-4" /> Exportar ({filteredLeads.length})
            </button>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800 animate-in slide-in-from-top-2">
            <div className="flex flex-col md:flex-row gap-4 items-end">
              <div className="flex-1">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">Status</label>
                <select
                  value={filterStage}
                  onChange={(e) => setFilterStage(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-2 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="all">Todos</option>
                  <option value="Novo">Novo</option>
                  <option value="Contatado">Contatado</option>
                  <option value="Qualificado">Qualificado</option>
                  <option value="Negociação">Negociação</option>
                  <option value="Perdido">Perdido</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">Score Mínimo</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={filterMinScore}
                  onChange={(e) => setFilterMinScore(Number(e.target.value))}
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-2 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <button
                onClick={handleResetFilters}
                className="px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                Limpar Filtros
              </button>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          {filteredLeads.length === 0 ? (
            <div className="p-12 text-center">
              <Users className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400 font-medium">Nenhum lead encontrado</p>
              <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
                {leads.length === 0 
                  ? 'Comece adicionando seu primeiro lead' 
                  : 'Tente ajustar os filtros ou termo de busca'}
              </p>
            </div>
          ) : (
            <table className="w-full text-left text-sm text-gray-600 dark:text-gray-400">
              <thead className="bg-gray-50 dark:bg-gray-800/50 text-xs uppercase font-semibold text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-800">
                <tr>
                  <th className="px-6 py-4">Nome / Empresa</th>
                  <th className="px-6 py-4">Telefone</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Score</th>
                  <th className="px-6 py-4">Último Contato</th>
                  <th className="px-6 py-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {filteredLeads.map(lead => (
                  <tr key={lead.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-900 dark:text-white">{lead.name}</span>
                        <span className="text-xs text-gray-500">{lead.company}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-900 dark:text-white">{formatPhoneForDisplay(lead.phone)}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border
                        ${lead.stage === 'Qualificado' ? 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-900' :
                          lead.stage === 'Negociação' ? 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-900' :
                          lead.stage === 'Novo' ? 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-900' :
                          'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700'
                        }`}>
                        {lead.stage}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${lead.progress > 70 ? 'bg-green-500' : lead.progress > 40 ? 'bg-yellow-500' : 'bg-red-500'}`}
                            style={{ width: `${lead.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-medium">{lead.progress}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-600 dark:text-gray-400">{lead.lastContact}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={onNavigateToChat}
                          className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors" title="Conversar"
                        >
                          <MessageSquare className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleEditLead(lead)}
                          className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors" title="Editar"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteLead(lead.id)}
                          className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" title="Remover"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* New/Edit Lead Modal */}
      {(showNewLeadModal || showEditLeadModal) && (
        <LeadModal
          lead={editingLead}
          onSave={handleSaveLead}
          onClose={() => {
            setShowNewLeadModal(false);
            setShowEditLeadModal(false);
            setEditingLead(null);
          }}
        />
      )}
    </div>
  );
};

const AgentConfig: React.FC<{ 
  apiKeys: ApiKeys; 
  setApiKeys: (keys: ApiKeys) => void;
  stages: FunnelStage[];
  setStages: (stages: FunnelStage[]) => void;
  selectedModel: string;
  setSelectedModel: (model: string) => void;
  systemPrompt: string;
  setSystemPrompt: (prompt: string) => void;
  evolutionConfig: EvolutionConfig;
  setEvolutionConfig: (config: EvolutionConfig) => void;
}> = ({ apiKeys, setApiKeys, stages, setStages, selectedModel, setSelectedModel, systemPrompt, setSystemPrompt, evolutionConfig, setEvolutionConfig }) => {
  const [newStageName, setNewStageName] = useState("");
  const [newStageCriteria, setNewStageCriteria] = useState("");
  const [showKeyGoogle, setShowKeyGoogle] = useState(false);
  const [showKeyOpenAI, setShowKeyOpenAI] = useState(false);
  const [editingStageId, setEditingStageId] = useState<string | null>(null);
  const [editingStageName, setEditingStageName] = useState("");
  const [editingStageCriteria, setEditingStageCriteria] = useState("");
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
  const [validatedApis, setValidatedApis] = useState<{ google: boolean; openai: boolean }>({ google: false, openai: false });
  const [validatingApi, setValidatingApi] = useState<'google' | 'openai' | null>(null);
  const [showEvolutionKey, setShowEvolutionKey] = useState(false);
  const [creatingInstance, setCreatingInstance] = useState(false);
  const [qrCodePolling, setQrCodePolling] = useState<NodeJS.Timeout | null>(null);
  const qrCodePollingRef = useRef<NodeJS.Timeout | null>(null);

  // Carregar APIs validadas do localStorage
  useEffect(() => {
    try {
      const savedConfig = localStorage.getItem('leadboost_ai_config');
      if (savedConfig) {
        const config = JSON.parse(savedConfig);
        if (config.validatedApis) {
          setValidatedApis(config.validatedApis);
        } else {
          // Se não houver validações salvas, verificar se há chaves preenchidas
          const hasGoogle = config.apiKeys?.google && config.apiKeys.google.trim().length > 0;
          const hasOpenAI = config.apiKeys?.openai && config.apiKeys.openai.trim().length > 0;
          setValidatedApis({ google: hasGoogle, openai: hasOpenAI });
        }
      }
    } catch (error) {
      console.error('Erro ao carregar APIs validadas:', error);
    }
  }, []);

  // Ajustar modelo selecionado baseado nas APIs validadas
  useEffect(() => {
    if (validatedApis.google && !validatedApis.openai && selectedModel === 'gpt-4') {
      setSelectedModel('gemini-pro');
    } else if (validatedApis.openai && !validatedApis.google && selectedModel === 'gemini-pro') {
      setSelectedModel('gpt-4');
    } else if (!validatedApis.google && !validatedApis.openai) {
      setSelectedModel('gemini-pro'); // Valor padrão
    }
  }, [validatedApis, selectedModel]);

  // Função para normalizar URL (adicionar protocolo se necessário)
  const normalizeUrl = (url: string): string => {
    let normalized = url.trim();
    // Se não começar com http:// ou https://, adicionar https://
    if (!normalized.match(/^https?:\/\//)) {
      normalized = `https://${normalized}`;
    }
    // Remover barra final
    return normalized.replace(/\/+$/, '');
  };

  // Função para verificar status da conexão
  const checkConnectionStatus = async () => {
    if (!evolutionConfig.baseUrl || !evolutionConfig.apiKey || !evolutionConfig.instanceName) return;

    try {
      // Normalizar URL
      const baseUrl = normalizeUrl(evolutionConfig.baseUrl);
      
      // Tentar primeiro buscar status específico da instância (mais confiável)
      try {
        const instanceResponse = await fetch(`${baseUrl}/instance/fetchInstances`, {
          method: 'GET',
          headers: {
            'apikey': evolutionConfig.apiKey
          }
        });

        if (instanceResponse.ok) {
          const instances = await instanceResponse.json();
          const instancesList = Array.isArray(instances) ? instances : (instances.data || []);
          
          // Buscar instância por nome (case-insensitive)
          const instanceNameLower = evolutionConfig.instanceName.toLowerCase().trim();
          const instance = instancesList.find((inst: any) => {
            const instName = (inst.instance?.instanceName || inst.instanceName || '').toString().toLowerCase().trim();
            return instName === instanceNameLower;
          });
          
          if (instance) {
            // O status pode estar em vários lugares
            const rawStatus = instance.instance?.state || 
                             instance.state || 
                             instance.instance?.status ||
                             instance.status ||
                             'disconnected';
            
            const normalizedStatus = typeof rawStatus === 'string' ? rawStatus.toLowerCase().trim() : rawStatus;
            
            console.log('📊 Status detectado:', normalizedStatus, '| Dados da instância:', {
              instanceName: instance.instance?.instanceName || instance.instanceName,
              state: rawStatus,
              fullInstance: instance
            });
            
            // Verificar se está conectado (várias variações possíveis)
            const isConnected = normalizedStatus === 'open' || 
                               normalizedStatus === 'connected' ||
                               normalizedStatus === 'ready' ||
                               normalizedStatus === 'started';
            
            setEvolutionConfig(prev => {
              // Forçar atualização mesmo se o status for o mesmo (para garantir que o QR code seja removido)
              const newConfig = { 
                ...prev, 
                connectionStatus: normalizedStatus 
              };
              
              // Se conectado, remover QR code
              if (isConnected) {
                newConfig.qrCode = undefined;
                console.log('✅ Instância conectada! Removendo QR code...');
              }
              
              return newConfig;
            });
            
            // Se conectado, parar polling
            if (isConnected) {
              if (qrCodePollingRef.current) {
                clearInterval(qrCodePollingRef.current);
                qrCodePollingRef.current = null;
                setQrCodePolling(null);
                console.log('✅ Polling parado - instância conectada');
              }
              return; // Sair aqui se conectado
            }
          } else {
            console.log('⚠️ Instância não encontrada na lista. Continuando polling...');
          }
        }
      } catch (fetchError) {
        console.error('Erro ao buscar instâncias:', fetchError);
      }
      
      // Se não encontrou ou não está conectado, tentar endpoint específico da instância
      try {
        const statusResponse = await fetch(`${baseUrl}/instance/connectionState/${evolutionConfig.instanceName}`, {
          method: 'GET',
          headers: {
            'apikey': evolutionConfig.apiKey
          }
        });
        
        if (statusResponse.ok) {
          const statusData = await statusResponse.json();
          const state = statusData.state || statusData.status || statusData.connectionState;
          
          if (state) {
            const normalizedState = typeof state === 'string' ? state.toLowerCase().trim() : state;
            const isConnected = normalizedState === 'open' || 
                               normalizedState === 'connected' ||
                               normalizedState === 'ready';
            
            if (isConnected) {
              setEvolutionConfig(prev => ({
                ...prev,
                connectionStatus: normalizedState,
                qrCode: undefined
              }));
              
              if (qrCodePollingRef.current) {
                clearInterval(qrCodePollingRef.current);
                qrCodePollingRef.current = null;
                setQrCodePolling(null);
                console.log('✅ Status confirmado via endpoint específico - conectado!');
              }
            }
          }
        }
      } catch (statusError) {
        // Endpoint específico pode não existir em todas as versões, ignorar erro
        console.log('Endpoint de status específico não disponível (normal)');
      }
      
    } catch (error) {
      console.error('Erro ao verificar status:', error);
    }
  };

  // Função para iniciar polling do QR code
  const startQrCodePolling = () => {
    // Limpar polling anterior se existir
    if (qrCodePollingRef.current) {
      clearInterval(qrCodePollingRef.current);
      qrCodePollingRef.current = null;
    }
    
    console.log('🔄 Iniciando polling de status da instância...');
    
    // Verificar status imediatamente
    checkConnectionStatus();
    
    // Verificar a cada 2 segundos quando está conectando (mais frequente)
    const interval = setInterval(() => {
      checkConnectionStatus();
    }, 2000);
    
    qrCodePollingRef.current = interval;
    setQrCodePolling(interval);
    
    // Parar polling após 10 minutos se não conectar
    setTimeout(() => {
      if (qrCodePollingRef.current) {
        clearInterval(qrCodePollingRef.current);
        qrCodePollingRef.current = null;
        setQrCodePolling(null);
        
        // Verificar status atual usando uma função que acessa o estado mais recente
        setEvolutionConfig(prev => {
          const currentStatus = prev.connectionStatus?.toLowerCase() || '';
          const isConnected = currentStatus === 'open' || 
                             currentStatus === 'connected' ||
                             currentStatus === 'ready' ||
                             currentStatus === 'started';
          
          if (!isConnected) {
            console.warn('⏱️ Tempo limite de polling excedido');
            alert('Tempo limite excedido. O QR code pode ter expirado. Tente clicar em "Atualizar QR Code" ou verifique se a conexão foi concluída no WhatsApp.');
          }
          
          return prev;
        });
      }
    }, 600000); // 10 minutos
  };

  // Limpar polling ao desmontar
  useEffect(() => {
    return () => {
      if (qrCodePollingRef.current) {
        clearInterval(qrCodePollingRef.current);
        qrCodePollingRef.current = null;
      }
    };
  }, []);

  // Função para desconectar instância
  const handleDisconnectInstance = async () => {
    if (!window.confirm('Tem certeza que deseja desconectar a instância? Isso não deletará a instância no Evolution, apenas desconectará do LeadBoost.')) {
      return;
    }

    try {
      // Limpar polling se estiver ativo
      if (qrCodePollingRef.current) {
        clearInterval(qrCodePollingRef.current);
        qrCodePollingRef.current = null;
        setQrCodePolling(null);
      }

      // Limpar configuração local
      setEvolutionConfig({
        ...evolutionConfig,
        qrCode: undefined,
        connectionStatus: undefined,
        instanceName: ''
      });

      alert('Instância desconectada com sucesso!');
    } catch (error: any) {
      console.error('Erro ao desconectar instância:', error);
      alert(`Erro ao desconectar: ${error.message || 'Erro desconhecido'}`);
    }
  };

  // Função para validar API
  const validateApi = async (apiType: 'google' | 'openai') => {
    const apiKey = apiType === 'google' ? apiKeys.google : apiKeys.openai;
    
    if (!apiKey || apiKey.trim().length === 0) {
      alert('Por favor, insira uma chave API antes de validar.');
      return;
    }

    setValidatingApi(apiType);

    try {
      // Validação básica do formato da chave
      let isValid = false;
      
      if (apiType === 'google') {
        // Google Gemini API keys geralmente começam com "AIza" e têm pelo menos 39 caracteres
        isValid = apiKey.trim().length >= 39 && (apiKey.startsWith('AIza') || apiKey.length > 30);
      } else if (apiType === 'openai') {
        // OpenAI API keys começam com "sk-" e têm pelo menos 20 caracteres
        isValid = apiKey.trim().length >= 20 && apiKey.startsWith('sk-');
      }

      // Simular validação (substituir por validação real quando integrar com API)
      await new Promise(resolve => setTimeout(resolve, 1000));

      if (isValid) {
        setValidatedApis(prev => ({ ...prev, [apiType]: true }));
        
        // Salvar validação no localStorage
        const savedConfig = localStorage.getItem('leadboost_ai_config');
        const config = savedConfig ? JSON.parse(savedConfig) : {};
        config.validatedApis = { ...validatedApis, [apiType]: true };
        localStorage.setItem('leadboost_ai_config', JSON.stringify(config));
        
        alert(`${apiType === 'google' ? 'Google Gemini' : 'OpenAI'} API validada com sucesso!`);
      } else {
        alert(`Chave API inválida. Verifique o formato da chave ${apiType === 'google' ? 'Google Gemini' : 'OpenAI'}.`);
      }
    } catch (error) {
      console.error('Erro ao validar API:', error);
      alert('Erro ao validar API. Tente novamente.');
    } finally {
      setValidatingApi(null);
    }
  };

  const handleAddStage = () => {
    if (newStageName.trim() && newStageCriteria.trim()) {
      setStages([...stages, { id: Date.now().toString(), name: newStageName.trim(), criteria: newStageCriteria.trim() }]);
      setNewStageName("");
      setNewStageCriteria("");
    }
  };

  const handleRemoveStage = (id: string) => {
    if (window.confirm('Tem certeza que deseja remover esta etapa?')) {
      setStages(stages.filter(s => s.id !== id));
      if (editingStageId === id) {
        setEditingStageId(null);
        setEditingStageName("");
        setEditingStageCriteria("");
      }
    }
  };

  const handleStartEditStage = (stage: FunnelStage) => {
    setEditingStageId(stage.id);
    setEditingStageName(stage.name);
    setEditingStageCriteria(stage.criteria);
  };

  const handleCancelEditStage = () => {
    setEditingStageId(null);
    setEditingStageName("");
    setEditingStageCriteria("");
  };

  const handleSaveEditStage = () => {
    if (editingStageName.trim() && editingStageCriteria.trim() && editingStageId) {
      setStages(stages.map(s => 
        s.id === editingStageId 
          ? { ...s, name: editingStageName.trim(), criteria: editingStageCriteria.trim() }
          : s
      ));
      setEditingStageId(null);
      setEditingStageName("");
      setEditingStageCriteria("");
    }
  };

  const handleSaveAll = async () => {
    setSaveStatus('saving');
    
    try {
      // Salvar no localStorage
      const configData = {
        apiKeys,
        stages,
        selectedModel,
        systemPrompt,
        validatedApis,
        evolutionConfig,
        savedAt: new Date().toISOString()
      };
      
      localStorage.setItem('leadboost_ai_config', JSON.stringify(configData));
      
      // Simular delay de salvamento (remover quando integrar com API real)
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setSaveStatus('success');
      setTimeout(() => setSaveStatus('idle'), 3000);
    } catch (error) {
      console.error('Erro ao salvar configurações:', error);
      setSaveStatus('error');
      setTimeout(() => setSaveStatus('idle'), 3000);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="mb-6">
        <h2 className="text-3xl font-black text-gray-900 dark:text-white">Configurações da IA</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2">Personalize o comportamento e a inteligência do seu assistente.</p>
      </div>

       {/* API Keys Settings */}
       <div className="bg-white dark:bg-bg-card-dark rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
            <ShieldCheck className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Conexão API</h3>
            <p className="text-sm text-gray-500">Gerenciamento de chaves de acesso.</p>
          </div>
        </div>

        <div className="space-y-4">
          {/* Google Gemini API - Sempre visível */}
          <label className="block">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-900 dark:text-white">Google Gemini API Key</span>
              {validatedApis.google && (
                <span className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400 font-medium">
                  <CheckCircle2 className="w-3 h-3" /> Validada
                </span>
              )}
            </div>
            <div className="relative">
              <input 
                type={showKeyGoogle ? "text" : "password"}
                value={apiKeys.google}
                onChange={(e) => {
                  setApiKeys({...apiKeys, google: e.target.value});
                  // Remover validação se a chave for alterada
                  if (validatedApis.google) {
                    setValidatedApis(prev => ({ ...prev, google: false }));
                  }
                }}
                placeholder="Cole sua chave API aqui..."
                className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 pr-24 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 outline-none"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                {apiKeys.google && !validatedApis.google && (
                  <button
                    onClick={() => validateApi('google')}
                    disabled={validatingApi === 'google'}
                    className="px-2 py-1 text-xs bg-primary text-white rounded hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
                  >
                    {validatingApi === 'google' ? (
                      <>
                        <Loader2 className="w-3 h-3 animate-spin" /> Validando...
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-3 h-3" /> Validar
                      </>
                    )}
                  </button>
                )}
                <button 
                  onClick={() => setShowKeyGoogle(!showKeyGoogle)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  {showKeyGoogle ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </label>

          {/* OpenAI API Key - Sempre visível */}
          <label className="block">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-900 dark:text-white">OpenAI API Key (ChatGPT)</span>
              {validatedApis.openai && (
                <span className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400 font-medium">
                  <CheckCircle2 className="w-3 h-3" /> Validada
                </span>
              )}
            </div>
            <div className="relative">
              <input 
                type={showKeyOpenAI ? "text" : "password"}
                value={apiKeys.openai}
                onChange={(e) => {
                  setApiKeys({...apiKeys, openai: e.target.value});
                  // Remover validação se a chave for alterada
                  if (validatedApis.openai) {
                    setValidatedApis(prev => ({ ...prev, openai: false }));
                  }
                }}
                placeholder="Cole sua chave API aqui..."
                className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 pr-24 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 outline-none"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                {apiKeys.openai && !validatedApis.openai && (
                  <button
                    onClick={() => validateApi('openai')}
                    disabled={validatingApi === 'openai'}
                    className="px-2 py-1 text-xs bg-primary text-white rounded hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
                  >
                    {validatingApi === 'openai' ? (
                      <>
                        <Loader2 className="w-3 h-3 animate-spin" /> Validando...
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-3 h-3" /> Validar
                      </>
                    )}
                  </button>
                )}
                <button 
                  onClick={() => setShowKeyOpenAI(!showKeyOpenAI)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  {showKeyOpenAI ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </label>

          {/* Mensagem quando nenhuma API está configurada */}
          {!validatedApis.google && !validatedApis.openai && apiKeys.google.trim() === '' && apiKeys.openai.trim() === '' && (
            <div className="text-center py-4 text-sm text-gray-500 dark:text-gray-400">
              <p>Configure e valide pelo menos uma API para começar a usar a IA.</p>
            </div>
          )}
        </div>
      </div>

      {/* Evolution API Settings */}
      <div className="bg-white dark:bg-bg-card-dark rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
            <Plug className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Integração WhatsApp (Evolution API)</h3>
            <p className="text-sm text-gray-500">Configure a conexão com Evolution API para receber conversas do WhatsApp.</p>
          </div>
        </div>


        <div className="space-y-4">
          {/* Campos comuns */}
          <label className="block">
            <span className="text-sm font-medium text-gray-900 dark:text-white mb-2 block">URL Base da API *</span>
            <input
              type="url"
              value={evolutionConfig.baseUrl}
              onChange={(e) => setEvolutionConfig({...evolutionConfig, baseUrl: e.target.value})}
              placeholder="evolution-evolution-api.k5tlyc.easypanel.host ou https://api.evolution.com.br"
              className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 outline-none"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              URL base do servidor Evolution API (pode ser apenas o domínio, ex: evolution-api.exemplo.com ou https://evolution-api.exemplo.com)
            </p>
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-900 dark:text-white mb-2 block">API Key *</span>
            <div className="relative">
              <input
                type={showEvolutionKey ? "text" : "password"}
                value={evolutionConfig.apiKey}
                onChange={(e) => setEvolutionConfig({...evolutionConfig, apiKey: e.target.value})}
                placeholder="Cole sua API Key do Evolution aqui..."
                className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 pr-10 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 outline-none"
              />
              <button
                onClick={() => setShowEvolutionKey(!showEvolutionKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                {showEvolutionKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Chave de API gerada no painel do Evolution API
            </p>
          </label>

          {/* Criar Nova Instância - Mostrar apenas se não houver instância criada ou se estiver desconectada */}
          {!evolutionConfig.instanceName || !evolutionConfig.connectionStatus || evolutionConfig.connectionStatus === 'disconnected' ? (
            <>
              <label className="block">
                <span className="text-sm font-medium text-gray-900 dark:text-white mb-2 block">Nome da Nova Instância</span>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={evolutionConfig.instanceName}
                    onChange={(e) => setEvolutionConfig({...evolutionConfig, instanceName: e.target.value})}
                    placeholder="Deixe vazio para gerar automaticamente"
                    className="flex-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 outline-none"
                  />
                  <button
                    onClick={() => {
                      // Gerar nome aleatório
                      const randomName = `leadboost-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
                      setEvolutionConfig({...evolutionConfig, instanceName: randomName});
                    }}
                    className="px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    title="Gerar nome aleatório"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Deixe vazio para gerar automaticamente ou clique no ícone para gerar um nome aleatório
                </p>
              </label>

              <button
                onClick={async () => {
                  if (!evolutionConfig.baseUrl || !evolutionConfig.apiKey) {
                    alert('Preencha URL Base e API Key');
                    return;
                  }
                  setCreatingInstance(true);
                  try {
                    // Normalizar URL (adicionar protocolo se necessário)
                    const baseUrl = normalizeUrl(evolutionConfig.baseUrl);
                    
                    // Gerar nome da instância se não foi preenchido
                    let instanceName = evolutionConfig.instanceName.trim();
                    if (!instanceName) {
                      instanceName = `leadboost-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
                      setEvolutionConfig({...evolutionConfig, instanceName: instanceName});
                    }
                    
                    // Gerar token aleatório (32 caracteres alfanuméricos)
                    const generateRandomToken = () => {
                      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
                      let token = '';
                      for (let i = 0; i < 32; i++) {
                        token += chars.charAt(Math.floor(Math.random() * chars.length));
                      }
                      return token;
                    };
                    const randomToken = generateRandomToken();
                    
                    // Verificar se a instância já existe
                    try {
                      const checkResponse = await fetch(`${baseUrl}/instance/fetchInstances`, {
                        method: 'GET',
                        headers: {
                          'apikey': evolutionConfig.apiKey
                        }
                      });
                      
                      if (checkResponse.ok) {
                        const instances = await checkResponse.json();
                        const instancesList = Array.isArray(instances) ? instances : (instances.data || []);
                        const existingInstance = instancesList.find((inst: any) => 
                          (inst.instance?.instanceName === instanceName) || 
                          (inst.instanceName === instanceName)
                        );
                        
                        if (existingInstance) {
                          // Instância já existe, apenas buscar QR code
                          console.log('Instância já existe, buscando QR code...');
                          const qrResponse = await fetch(`${baseUrl}/instance/connect/${instanceName}`, {
                            method: 'GET',
                            headers: {
                              'apikey': evolutionConfig.apiKey
                            }
                          });
                          
                          if (qrResponse.ok) {
                            const qrData = await qrResponse.json();
                            let qrCodeBase64 = qrData.code;
                            
                            if (!qrCodeBase64) {
                              qrCodeBase64 = qrData.qrcode?.base64 || 
                                            qrData.qrcode?.code || 
                                            qrData.base64 ||
                                            qrData.data;
                            }
                            
                            if (qrCodeBase64) {
                              const cleanBase64 = qrCodeBase64.replace(/^data:image\/[a-z]+;base64,/, '');
                              setEvolutionConfig({
                                ...evolutionConfig,
                                instanceName: instanceName,
                                qrCode: cleanBase64,
                                connectionStatus: 'connecting'
                              });
                              startQrCodePolling();
                              setCreatingInstance(false);
                              return;
                            }
                          }
                        }
                      }
                    } catch (checkError) {
                      console.log('Erro ao verificar instâncias (continuando criação):', checkError);
                    }
                    
                    // Criar instância via Evolution API
                    // Segundo a documentação, pode requerer integration e outros parâmetros
                    const createBody: any = {
                      instanceName: instanceName,
                      integration: 'WHATSAPP-BAILEYS', // Integração padrão do WhatsApp
                      qrcode: true // Gerar QR code automaticamente
                    };
                    
                    console.log('Tentando criar instância:', {
                      url: `${baseUrl}/instance/create`,
                      body: createBody,
                      apiKey: evolutionConfig.apiKey.substring(0, 8) + '...'
                    });
                    
                    // Tentar criar instância (algumas versões podem requerer token, outras não)
                    let createResponse = await fetch(`${baseUrl}/instance/create`, {
                      method: 'POST',
                      headers: {
                        'Content-Type': 'application/json',
                        'apikey': evolutionConfig.apiKey
                      },
                      body: JSON.stringify(createBody)
                    });

                    let responseText = '';
                    try {
                      responseText = await createResponse.text();
                      console.log('Resposta da criação (sem token) - Texto:', responseText);
                    } catch (e) {
                      console.log('Não foi possível ler resposta como texto');
                    }
                    
                    console.log('Resposta da criação (sem token):', {
                      status: createResponse.status,
                      statusText: createResponse.statusText,
                      ok: createResponse.ok,
                      responsePreview: responseText.substring(0, 200)
                    });

                    // Se falhar, tentar diferentes abordagens
                    if (!createResponse.ok && createResponse.status !== 409) {
                      // Tentar sem integration primeiro (alguns servidores não precisam)
                      if (createBody.integration) {
                        console.log('Tentativa com integration falhou, tentando sem integration...');
                        const createBodyWithoutIntegration = {
                          instanceName: instanceName,
                          qrcode: true
                        };
                        
                        createResponse = await fetch(`${baseUrl}/instance/create`, {
                          method: 'POST',
                          headers: {
                            'Content-Type': 'application/json',
                            'apikey': evolutionConfig.apiKey
                          },
                          body: JSON.stringify(createBodyWithoutIntegration)
                        });
                        
                        try {
                          responseText = await createResponse.text();
                          console.log('Resposta da criação (sem integration) - Texto:', responseText);
                        } catch (e) {
                          console.log('Não foi possível ler resposta como texto');
                        }
                        
                        console.log('Resposta da criação (sem integration):', {
                          status: createResponse.status,
                          statusText: createResponse.statusText,
                          ok: createResponse.ok,
                          responsePreview: responseText.substring(0, 200)
                        });
                      }
                      
                      // Se ainda falhar, tentar com token
                      if (!createResponse.ok && createResponse.status !== 409) {
                        console.log('Tentativa sem integration falhou, tentando com token...');
                        createBody.token = randomToken;
                        delete createBody.integration; // Remover integration se estiver causando problema
                        console.log('Tentando com token:', createBody);
                        
                        createResponse = await fetch(`${baseUrl}/instance/create`, {
                          method: 'POST',
                          headers: {
                            'Content-Type': 'application/json',
                            'apikey': evolutionConfig.apiKey
                          },
                          body: JSON.stringify(createBody)
                        });
                        
                        try {
                          responseText = await createResponse.text();
                          console.log('Resposta da criação (com token) - Texto:', responseText);
                        } catch (e) {
                          console.log('Não foi possível ler resposta como texto');
                        }
                        
                        console.log('Resposta da criação (com token):', {
                          status: createResponse.status,
                          statusText: createResponse.statusText,
                          ok: createResponse.ok,
                          responsePreview: responseText.substring(0, 200)
                        });
                      }
                    }

                    let createData: any = null;
                    let instanceCreated = false;
                    let instanceExists = false;
                    
                    if (!createResponse.ok) {
                      let errorMessage = 'Erro ao criar instância';
                      let errorDetails: any = null;
                      
                      // Tentar parsear resposta (já temos o texto se foi lido antes)
                      try {
                        if (responseText) {
                          errorDetails = JSON.parse(responseText);
                        } else {
                          // Tentar clonar e ler novamente
                          const clonedResponse = createResponse.clone();
                          errorDetails = await clonedResponse.json();
                        }
                      } catch (e) {
                        console.log('Não foi possível parsear resposta como JSON:', e);
                        errorDetails = null;
                      }
                      
                      console.error('Erro completo da API:', errorDetails);
                      console.error('Status:', createResponse.status);
                      console.error('Body enviado:', createBody);
                      console.error('Resposta completa:', responseText || 'Não disponível');
                        
                      // Tentar extrair mensagem de erro de diferentes formatos
                      if (errorDetails) {
                        if (Array.isArray(errorDetails.response?.message)) {
                          errorMessage = errorDetails.response.message[0];
                        } else if (typeof errorDetails.response?.message === 'string') {
                          errorMessage = errorDetails.response.message;
                        } else if (errorDetails.message) {
                          errorMessage = errorDetails.message;
                        } else if (errorDetails.error) {
                          errorMessage = errorDetails.error;
                        } else {
                          errorMessage = `Erro ${createResponse.status}: ${createResponse.statusText}`;
                        }
                      } else {
                        errorMessage = `Erro ${createResponse.status}: ${createResponse.statusText}`;
                      }
                      
                        // Se o erro for que a instância já existe, verificar se realmente existe
                      const errorLower = errorMessage.toLowerCase();
                      if (errorLower.includes('already exists') || 
                          errorLower.includes('já existe') ||
                          errorLower.includes('duplicate') ||
                          errorLower.includes('instance already') ||
                          createResponse.status === 409) {
                        console.log('Erro indica que instância já existe, verificando...');
                        
                        // Verificar se a instância realmente existe
                        try {
                          const verifyResponse = await fetch(`${baseUrl}/instance/fetchInstances`, {
                            method: 'GET',
                            headers: {
                              'apikey': evolutionConfig.apiKey
                            }
                          });
                          
                          if (verifyResponse.ok) {
                            const instances = await verifyResponse.json();
                            const instancesList = Array.isArray(instances) ? instances : (instances.data || []);
                            const foundInstance = instancesList.find((inst: any) => 
                              (inst.instance?.instanceName === instanceName) || 
                              (inst.instanceName === instanceName)
                            );
                            
                            if (foundInstance) {
                              console.log('✅ Instância confirmada como existente:', foundInstance);
                              instanceExists = true;
                              instanceCreated = true;
                            } else {
                              console.warn('⚠️ Erro diz que instância existe, mas não foi encontrada na lista');
                              // Mesmo assim, tentar buscar QR code - pode estar em processo de criação
                              instanceExists = true;
                              instanceCreated = true;
                            }
                          } else {
                            console.warn('⚠️ Não foi possível verificar instâncias, mas continuando...');
                            instanceExists = true;
                            instanceCreated = true;
                          }
                        } catch (verifyError) {
                          console.warn('⚠️ Erro ao verificar instâncias:', verifyError);
                          // Continuar mesmo assim
                          instanceExists = true;
                          instanceCreated = true;
                        }
                      } else {
                        // Erro real na criação - não continuar
                        alert(`Erro ao criar instância: ${errorMessage}\n\nStatus: ${createResponse.status}\n\nDetalhes no console.\n\nVerifique:\n- Se a API Key está correta\n- Se a URL está acessível\n- Se o nome da instância é válido\n- Se o servidor Evolution API está funcionando`);
                        setCreatingInstance(false);
                        return;
                      }
                    } else {
                      // Sucesso na criação
                      try {
                        if (responseText) {
                          createData = JSON.parse(responseText);
                        } else {
                          createData = await createResponse.json();
                        }
                        console.log('✅ Instância criada com sucesso:', createData);
                        instanceCreated = true;
                        
                        // Verificar se a resposta já contém o QR code como imagem base64
                        // A resposta pode ter o QR code em diferentes formatos
                        let qrCodeFromResponse: string | null = null;
                        let isBase64Image = false;
                        
                        // Verificar se há imagem base64 na resposta
                        if (createData.qrcode?.base64) {
                          qrCodeFromResponse = createData.qrcode.base64;
                          isBase64Image = true;
                          console.log('✅ QR Code (base64) encontrado na resposta de criação!');
                        } else if (createData.base64) {
                          qrCodeFromResponse = createData.base64;
                          isBase64Image = true;
                          console.log('✅ QR Code (base64) encontrado na resposta!');
                        }
                        
                        // Se encontrou imagem base64, usar diretamente
                        if (qrCodeFromResponse && isBase64Image) {
                          const cleanBase64 = qrCodeFromResponse.replace(/^data:image\/[a-z]+;base64,/, '');
                          
                          setEvolutionConfig({
                            ...evolutionConfig,
                            instanceName: instanceName,
                            qrCode: cleanBase64,
                            connectionStatus: 'connecting'
                          });
                          
                          // Iniciar polling para verificar status
                          startQrCodePolling();
                          setCreatingInstance(false);
                          console.log('✅ QR Code exibido diretamente da resposta de criação!');
                          return; // Sair aqui, não precisa buscar QR code novamente
                        }
                        
                        // Se encontrou código mas não é imagem, precisamos buscar a imagem
                        // O código pode estar em qrcode.code, code, ou instance.qrcode.code
                        if (createData.qrcode?.code || createData.code || createData.instance?.qrcode?.code) {
                          console.log('✅ Código de conexão encontrado, mas não é imagem. Buscando imagem do QR code...');
                          // Continuar para buscar a imagem via /instance/connect
                        }
                      } catch (e) {
                        // Resposta OK mas sem JSON - considerar como sucesso
                        console.log('✅ Resposta OK (sem JSON), instância provavelmente criada');
                        console.log('Resposta recebida:', responseText || 'Vazia');
                        instanceCreated = true;
                      }
                    }
                    
                    // Se não conseguiu criar nem já existe, parar aqui
                    if (!instanceCreated && !instanceExists) {
                      alert('Não foi possível criar a instância. Verifique os logs no console.');
                      setCreatingInstance(false);
                      return;
                    }

                    // Se chegou aqui, não encontrou QR code na resposta, então buscar via API
                    // Aguardar um pouco para a instância estar pronta
                    if (instanceCreated && !instanceExists) {
                      console.log('QR Code não encontrado na resposta, aguardando 2 segundos antes de buscar...');
                      await new Promise(resolve => setTimeout(resolve, 2000));
                    } else if (instanceExists) {
                      console.log('Instância já existia, aguardando 1 segundo...');
                      await new Promise(resolve => setTimeout(resolve, 1000));
                    }

                    // Buscar QR code via endpoint /instance/connect
                    console.log('Buscando QR code para instância:', instanceName);
                    let qrAttempts = 0;
                    const maxQrAttempts = 3;
                    let qrCodeFound = false;
                    
                    while (qrAttempts < maxQrAttempts && !qrCodeFound) {
                      const qrResponse = await fetch(`${baseUrl}/instance/connect/${instanceName}`, {
                        method: 'GET',
                        headers: {
                          'apikey': evolutionConfig.apiKey
                        }
                      });
                      
                      if (qrResponse.ok) {
                        const qrData = await qrResponse.json();
                        console.log('Dados do QR code (tentativa', qrAttempts + 1, '):', qrData);
                        
                        // Segundo a documentação, a resposta contém 'code' (QR code em base64) e 'pairingCode'
                        let qrCodeBase64 = qrData.qrcode?.base64 || qrData.base64;
                        let qrCodeString = qrData.code || qrData.qrcode?.code;
                        
                        // Se não encontrou imagem base64, tenta outros formatos
                        if (!qrCodeBase64) {
                          qrCodeBase64 = qrData.data || qrData.qrcode;
                        }
                        
                        // Função para verificar se é base64 válido de imagem
                        const isValidBase64Image = (str: string): boolean => {
                          if (!str) return false;
                          // Remove prefixo data:image se houver
                          const clean = str.replace(/^data:image\/[a-z]+;base64,/, '');
                          // Base64 válido geralmente tem caracteres alfanuméricos, +, /, = e não começa com caracteres especiais como @
                          return /^[A-Za-z0-9+/=]+$/.test(clean) && clean.length > 100 && !clean.startsWith('2@');
                        };
                        
                        // Se encontrou imagem base64 válida, usar diretamente
                        if (qrCodeBase64 && isValidBase64Image(qrCodeBase64)) {
                          const cleanBase64 = qrCodeBase64.replace(/^data:image\/[a-z]+;base64,/, '');
                          
                          setEvolutionConfig({
                            ...evolutionConfig,
                            instanceName: instanceName,
                            qrCode: cleanBase64,
                            connectionStatus: 'connecting'
                          });
                          
                          // Iniciar polling para verificar status
                          startQrCodePolling();
                          qrCodeFound = true;
                          console.log('✅ QR Code (imagem base64) encontrado e exibido!');
                        } else if (qrCodeString) {
                          // Se encontrou código mas não é imagem, gerar QR code a partir do código
                          console.log('Código de conexão encontrado, gerando imagem QR code...');
                          try {
                            // Usar serviço online para gerar QR code a partir do código
                            const qrCodeImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrCodeString)}`;
                            
                            // Converter URL da imagem para base64
                            const imgResponse = await fetch(qrCodeImageUrl);
                            if (imgResponse.ok) {
                              const blob = await imgResponse.blob();
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                const base64String = (reader.result as string).split(',')[1];
                                setEvolutionConfig({
                                  ...evolutionConfig,
                                  instanceName: instanceName,
                                  qrCode: base64String,
                                  connectionStatus: 'connecting'
                                });
                                startQrCodePolling();
                                qrCodeFound = true;
                                console.log('✅ QR Code gerado a partir do código de conexão!');
                              };
                              reader.readAsDataURL(blob);
                              // Aguardar conversão
                              await new Promise(resolve => setTimeout(resolve, 500));
                            } else {
                              throw new Error('Erro ao gerar QR code');
                            }
                          } catch (genError) {
                            console.error('Erro ao gerar QR code a partir do código:', genError);
                            // Continuar tentando
                          }
                        } else {
                          qrAttempts++;
                          if (qrAttempts < maxQrAttempts) {
                            console.log(`QR Code não encontrado, tentando novamente em 2 segundos... (${qrAttempts}/${maxQrAttempts})`);
                            await new Promise(resolve => setTimeout(resolve, 2000));
                          }
                        }
                      } else {
                        qrAttempts++;
                        if (qrAttempts < maxQrAttempts) {
                          console.log(`Erro ao buscar QR code, tentando novamente... (${qrAttempts}/${maxQrAttempts})`);
                          await new Promise(resolve => setTimeout(resolve, 2000));
                        } else {
                          let errorMessage = 'Erro ao buscar QR code';
                          try {
                            const errorData = await qrResponse.json();
                            errorMessage = errorData.response?.message?.[0] || 
                                          errorData.response?.message || 
                                          errorData.message || 
                                          errorData.error || 
                                          `Erro ${qrResponse.status}: ${qrResponse.statusText}`;
                          } catch (e) {
                            errorMessage = `Erro ${qrResponse.status}: ${qrResponse.statusText}`;
                          }
                          alert(`Erro ao buscar QR code após ${maxQrAttempts} tentativas: ${errorMessage}\n\nA instância pode ter sido criada. Tente clicar em "Atualizar QR Code".`);
                        }
                      }
                    }
                    
                    if (!qrCodeFound) {
                      console.warn('⚠️ QR Code não foi encontrado após todas as tentativas');
                    }
                    
                    setCreatingInstance(false);
                  } catch (error: any) {
                    console.error('Erro ao criar instância:', error);
                    alert(`Erro ao criar instância: ${error.message || 'Verifique as configurações e a URL do servidor.'}`);
                  } finally {
                    setCreatingInstance(false);
                  }
                }}
                disabled={creatingInstance || !evolutionConfig.baseUrl || !evolutionConfig.apiKey}
                className="w-full px-4 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {creatingInstance ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" /> Criando instância...
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5" /> Criar Instância e Gerar QR Code
                  </>
                )}
              </button>

            </>
          ) : (
            /* Mostrar status e botão desconectar quando instância estiver criada */
            <div className="space-y-4">
              <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">Instância Conectada</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{evolutionConfig.instanceName}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {evolutionConfig.connectionStatus && (() => {
                      const status = evolutionConfig.connectionStatus.toLowerCase();
                      const isConnected = status === 'open' || status === 'connected' || status === 'ready' || status === 'started';
                      const isConnecting = status === 'connecting' || status === 'pending';
                      
                      return (
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          isConnected
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                            : isConnecting
                            ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                        }`}>
                          {isConnected ? 'Conectado' :
                           isConnecting ? 'Conectando...' :
                           evolutionConfig.connectionStatus}
                        </span>
                      );
                    })()}
                  </div>
                </div>
                <button
                  onClick={handleDisconnectInstance}
                  className="w-full px-4 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                >
                  <Plug className="w-4 h-4 rotate-180" /> Desconectar Instância
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Exibir QR Code quando disponível e ainda não conectado */}
      {evolutionConfig.qrCode && (() => {
        const status = evolutionConfig.connectionStatus?.toLowerCase() || '';
        const isConnected = status === 'connected' || status === 'open' || status === 'ready' || status === 'started';
        // Não mostrar QR code se já estiver conectado
        return !isConnected;
      })() && (
        <div className="bg-white dark:bg-bg-card-dark rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
          <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
            Escaneie o QR Code com o WhatsApp
          </h4>
          <div className="flex justify-center mb-4">
            <img 
              src={`data:image/png;base64,${evolutionConfig.qrCode}`} 
              alt="QR Code WhatsApp" 
              className="w-64 h-64 border-4 border-white dark:border-gray-700 rounded-lg shadow-lg object-contain"
              onError={(e) => {
                console.error('Erro ao carregar imagem QR code');
                console.error('QR Code base64 (primeiros 100 chars):', evolutionConfig.qrCode?.substring(0, 100));
                const img = e.target as HTMLImageElement;
                if (evolutionConfig.qrCode) {
                  let cleanBase64 = evolutionConfig.qrCode;
                  if (!cleanBase64.startsWith('data:image')) {
                    cleanBase64 = cleanBase64.replace(/^data:image\/[a-z]+;base64,/, '');
                    img.src = `data:image/png;base64,${cleanBase64}`;
                  } else {
                    const parent = img.parentElement;
                    if (parent) {
                      parent.innerHTML = '<div class="w-64 h-64 border-4 border-red-300 dark:border-red-600 rounded-lg flex items-center justify-center bg-red-50 dark:bg-red-900"><p class="text-sm text-red-600 dark:text-red-400 text-center px-2">Erro ao carregar QR Code.<br/>Clique em "Atualizar QR Code"</p></div>';
                    }
                  }
                }
              }}
              onLoad={() => {
                console.log('✅ QR Code carregado com sucesso!');
              }}
            />
          </div>
          <div className="flex items-center justify-center gap-2 text-sm">
            {(() => {
              const status = evolutionConfig.connectionStatus?.toLowerCase() || '';
              const isConnecting = status === 'connecting' || status === 'pending' || status === 'close';
              const isConnected = status === 'connected' || status === 'open' || status === 'ready' || status === 'started';
              
              if (isConnected) {
                return (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span className="text-green-600 dark:text-green-400 font-medium">Conectado com sucesso!</span>
                  </>
                );
              } else if (isConnecting) {
                return (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-primary" />
                    <span className="text-gray-600 dark:text-gray-400">Aguardando conexão...</span>
                  </>
                );
              } else {
                return (
                  <>
                    <AlertCircle className="w-4 h-4 text-yellow-600" />
                    <span className="text-yellow-600 dark:text-yellow-400">Status: {status || 'desconhecido'}</span>
                  </>
                );
              }
            })()}
          </div>
          <div className="flex gap-2 justify-center mt-4">
            <button
              onClick={async () => {
                try {
                  const baseUrl = normalizeUrl(evolutionConfig.baseUrl);
                  const qrResponse = await fetch(`${baseUrl}/instance/connect/${evolutionConfig.instanceName}`, {
                    method: 'GET',
                    headers: {
                      'apikey': evolutionConfig.apiKey
                    }
                  });
                  
                  if (qrResponse.ok) {
                    const qrData = await qrResponse.json();
                    console.log('QR Code atualizado:', qrData);
                    
                    let qrCodeBase64 = qrData.code;
                    
                    if (!qrCodeBase64) {
                      qrCodeBase64 = qrData.qrcode?.base64 || 
                                    qrData.qrcode?.code || 
                                    qrData.base64 ||
                                    qrData.data ||
                                    qrData.qrcode;
                    }
                    
                    if (qrCodeBase64) {
                      const cleanBase64 = qrCodeBase64.replace(/^data:image\/[a-z]+;base64,/, '');
                      setEvolutionConfig(prev => ({ ...prev, qrCode: cleanBase64 }));
                    } else {
                      console.error('QR Code não encontrado na resposta:', qrData);
                      alert('QR Code não encontrado na resposta. A instância pode estar conectada.');
                    }
                  } else {
                    let errorMessage = 'Erro ao atualizar QR code';
                    try {
                      const errorData = await qrResponse.json();
                      errorMessage = errorData.response?.message?.[0] || 
                                    errorData.response?.message || 
                                    errorData.message || 
                                    errorData.error || 
                                    `Erro ${qrResponse.status}: ${qrResponse.statusText}`;
                    } catch (e) {
                      errorMessage = `Erro ${qrResponse.status}: ${qrResponse.statusText}`;
                    }
                    alert(`Erro ao atualizar QR code: ${errorMessage}`);
                  }
                } catch (error: any) {
                  console.error('Erro ao atualizar QR code:', error);
                  alert(`Erro ao atualizar QR code: ${error.message || 'Erro desconhecido'}`);
                }
              }}
              className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              <RefreshCw className="w-3 h-3 inline mr-1" /> Atualizar QR Code
            </button>
            <button
              onClick={() => {
                if (qrCodePolling) {
                  clearInterval(qrCodePolling);
                  setQrCodePolling(null);
                }
                setEvolutionConfig({...evolutionConfig, qrCode: undefined, connectionStatus: undefined});
              }}
              className="px-3 py-1.5 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Model Settings */}
      <div className="bg-white dark:bg-bg-card-dark rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
            <Bot className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Modelo e Comportamento</h3>
            <p className="text-sm text-gray-500">Defina como a IA deve processar e responder.</p>
          </div>
        </div>

        <div className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-gray-900 dark:text-white mb-2 block">Selecione o Modelo</span>
            <select 
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 outline-none"
              disabled={!validatedApis.google && !validatedApis.openai}
            >
              {validatedApis.google && <option value="gemini-pro">Google Gemini Pro</option>}
              {validatedApis.openai && <option value="gpt-4">OpenAI ChatGPT-4</option>}
              {!validatedApis.google && !validatedApis.openai && (
                <option value="">Configure e valide uma API primeiro</option>
              )}
            </select>
            {!validatedApis.google && !validatedApis.openai && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Você precisa validar pelo menos uma API para selecionar um modelo.
              </p>
            )}
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-900 dark:text-white mb-2 block">Instrução do Sistema (Prompt Principal)</span>
            <textarea 
              rows={6}
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 outline-none resize-none"
              placeholder="Ex: Você é um assistente de vendas experiente da empresa X. Seu tom deve ser profissional, porém amigável..."
            ></textarea>
            <p className="text-xs text-gray-500 mt-1">{systemPrompt.length} caracteres</p>
          </label>
        </div>
      </div>

      {/* Funnel Settings */}
      <div className="bg-white dark:bg-bg-card-dark rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
            <Filter className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Funil de Vendas</h3>
            <p className="text-sm text-gray-500">Defina as etapas e os critérios para a IA classificar os leads.</p>
          </div>
        </div>

        <div className="space-y-4">
          {stages.length === 0 ? (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              <p className="text-sm">Nenhuma etapa configurada</p>
              <p className="text-xs mt-1">Adicione etapas abaixo para começar</p>
            </div>
          ) : (
            stages.map((stage) => (
              <div key={stage.id} className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                {editingStageId === stage.id ? (
                  // Modo de edição
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-col md:flex-row gap-3">
                      <div className="w-full md:w-1/3">
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">Nome da Etapa</span>
                        <input
                          type="text"
                          value={editingStageName}
                          onChange={(e) => setEditingStageName(e.target.value)}
                          className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-2.5 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary/50"
                          placeholder="Nome da etapa"
                        />
                      </div>
                      <div className="w-full md:flex-1">
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">Critério (Prompt)</span>
                        <input
                          type="text"
                          value={editingStageCriteria}
                          onChange={(e) => setEditingStageCriteria(e.target.value)}
                          className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-2.5 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary/50"
                          placeholder="Critério da etapa"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={handleCancelEditStage}
                        className="px-3 py-1.5 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                      >
                        Cancelar
                      </button>
                      <button
                        onClick={handleSaveEditStage}
                        disabled={!editingStageName.trim() || !editingStageCriteria.trim()}
                        className="px-3 py-1.5 text-sm bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Salvar
                      </button>
                    </div>
                  </div>
                ) : (
                  // Modo de visualização
                  <div className="flex flex-col md:flex-row gap-3 items-start md:items-center">
                    <div className="w-full md:w-1/3">
                      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Etapa</span>
                      <p className="font-bold text-gray-900 dark:text-white mt-1">{stage.name}</p>
                    </div>
                    <div className="w-full md:flex-1">
                      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Critério (Prompt)</span>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{stage.criteria}</p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleStartEditStage(stage)}
                        className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                        title="Editar etapa"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleRemoveStage(stage.id)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        title="Remover etapa"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}

          <div className="pt-4 border-t border-gray-200 dark:border-gray-700 flex flex-col md:flex-row gap-3">
            <input 
              type="text" 
              placeholder="Nome da Etapa (ex: Interessado)" 
              value={newStageName}
              onChange={(e) => setNewStageName(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && newStageName.trim() && newStageCriteria.trim()) {
                  handleAddStage();
                }
              }}
              className="md:w-1/3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary/50"
            />
            <input 
              type="text" 
              placeholder="Critério (ex: Caso pergunte preço...)" 
              value={newStageCriteria}
              onChange={(e) => setNewStageCriteria(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && newStageName.trim() && newStageCriteria.trim()) {
                  handleAddStage();
                }
              }}
              className="flex-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary/50"
            />
            <button 
              onClick={handleAddStage}
              disabled={!newStageName.trim() || !newStageCriteria.trim()}
              className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" /> Adicionar
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-800">
        <div className="text-sm text-gray-500 dark:text-gray-400">
          {saveStatus === 'success' && (
            <span className="text-green-600 dark:text-green-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Configurações salvas com sucesso!
            </span>
          )}
          {saveStatus === 'error' && (
            <span className="text-red-600 dark:text-red-400 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" /> Erro ao salvar configurações
            </span>
          )}
          {saveStatus === 'saving' && (
            <span className="text-blue-600 dark:text-blue-400 flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" /> Salvando...
            </span>
          )}
        </div>
        <button 
          onClick={handleSaveAll}
          disabled={saveStatus === 'saving'}
          className="px-6 py-3 bg-primary text-white font-bold rounded-lg shadow-lg shadow-primary/20 hover:bg-primary-dark transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saveStatus === 'saving' ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" /> Salvando...
            </>
          ) : saveStatus === 'success' ? (
            <>
              <CheckCircle2 className="w-5 h-5" /> Salvo!
            </>
          ) : (
            <>
              <Save className="w-5 h-5" /> Salvar Configurações
            </>
          )}
        </button>
      </div>
    </div>
  );
};

const HelpCenter: React.FC = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-black text-gray-900 dark:text-white">Central de Ajuda</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2">Encontre respostas, tutoriais e suporte para o LeadBoost.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          { icon: BookOpen, title: "Documentação", desc: "Guias detalhados sobre todas as funcionalidades." },
          { icon: MessageSquare, title: "Chat Suporte", desc: "Fale com nossa equipe em tempo real." },
          { icon: Plug, title: "Integrações", desc: "Como conectar seu CRM e WhatsApp." }
        ].map((item, i) => (
          <div key={i} className="bg-white dark:bg-bg-card-dark p-6 rounded-xl border border-gray-200 dark:border-gray-800 text-center hover:shadow-lg transition-shadow cursor-pointer">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <item.icon className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
            <p className="text-sm text-gray-500">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-bg-card-dark rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-800">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">Perguntas Frequentes</h3>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-800">
          {[
            "Como conectar meu WhatsApp Business?",
            "O que acontece quando meus créditos de IA acabam?",
            "Como treinar o bot com meus próprios dados?",
            "É possível integrar com Salesforce ou HubSpot?"
          ].map((faq, i) => (
            <div key={i} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer flex justify-between items-center group">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{faq}</span>
              <ChevronDown className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const LoginView: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  return (
    <div className="flex min-h-screen w-full items-center justify-center p-4 bg-bg-light dark:bg-bg-dark">
      <div className="flex w-full max-w-6xl overflow-hidden rounded-xl shadow-2xl dark:shadow-black/40 bg-white dark:bg-bg-dark border border-gray-200 dark:border-gray-800">
        {/* Visual Section */}
        <div className="hidden lg:flex lg:w-1/2 flex-col justify-center bg-gray-900 p-12 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800 z-0"></div>
          <div className="relative z-10 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <h1 className="text-4xl font-black leading-tight tracking-tighter">
                Potencialize suas conversas com Inteligência Artificial
              </h1>
              <p className="text-base font-normal text-gray-400">
                Gerencie leads, automatize respostas e venda mais pelo WhatsApp.
              </p>
            </div>
            <div className="w-full aspect-video rounded-lg bg-gray-800 border border-gray-700 flex items-center justify-center overflow-hidden">
                <img src="https://picsum.photos/600/350?grayscale" alt="Abstract network" className="w-full h-full object-cover opacity-60" />
            </div>
          </div>
        </div>
        
        {/* Form Section */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center bg-bg-light dark:bg-bg-dark">
          <div className="mx-auto w-full max-w-md">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-whatsapp-green/10 rounded-lg">
                <Bot className="w-8 h-8 text-whatsapp-green" />
              </div>
              <span className="text-2xl font-bold text-gray-900 dark:text-white">LeadBoost AI</span>
            </div>
            
            <div className="mb-6">
              <h2 className="text-3xl font-black text-gray-900 dark:text-white">Acesse sua conta</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-1">Bem-vindo de volta! Faça login para continuar.</p>
            </div>

            <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
              <label className="flex flex-col w-full gap-2">
                <span className="text-sm font-medium text-gray-900 dark:text-white">E-mail</span>
                <input 
                  type="email" 
                  placeholder="exemplo@email.com" 
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-whatsapp-green/50 focus:border-whatsapp-green outline-none transition-all"
                />
              </label>
              
              <label className="flex flex-col w-full gap-2">
                <span className="text-sm font-medium text-gray-900 dark:text-white">Senha</span>
                <div className="relative">
                  <input 
                    type="password" 
                    placeholder="Digite sua senha" 
                    className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 pr-10 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-whatsapp-green/50 focus:border-whatsapp-green outline-none transition-all"
                  />
                  <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    <Eye className="w-5 h-5" />
                  </button>
                </div>
              </label>

              <div className="flex justify-end">
                <a href="#" className="text-sm font-medium text-whatsapp-green hover:underline">Esqueci minha senha</a>
              </div>

              <button type="submit" className="w-full py-3 px-4 bg-whatsapp-green hover:bg-whatsapp-dark text-white font-bold rounded-lg transition-colors shadow-lg shadow-whatsapp-green/20">
                Entrar
              </button>
            </form>

            <div className="relative my-6 text-center">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200 dark:border-gray-700"></div></div>
              <span className="relative bg-bg-light dark:bg-bg-dark px-4 text-sm text-gray-500">OU</span>
            </div>

            <button className="flex w-full items-center justify-center gap-3 py-3 px-4 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-700 dark:text-gray-300 font-medium bg-white dark:bg-gray-800">
               <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
               Entrar com Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Sidebar: React.FC<{ 
  currentView: ViewState; 
  setView: (v: ViewState) => void; 
  isOpen: boolean; 
  toggle: () => void;
  onLogout: () => void;
}> = ({ currentView, setView, isOpen, toggle, onLogout }) => {
  const NavItem = ({ view, icon: Icon, label }: { view: ViewState; icon: any; label: string }) => (
    <button
      onClick={() => {
        setView(view);
        if(window.innerWidth < 768) toggle(); // Close on mobile after click
      }}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg w-full transition-colors ${
        currentView === view 
          ? 'bg-primary/10 text-primary dark:bg-primary/20' 
          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={toggle}
        />
      )}
      
      <aside className={`fixed md:sticky top-0 h-screen bg-white dark:bg-bg-dark border-r border-gray-200 dark:border-gray-800 w-64 flex flex-col z-50 transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-tr from-primary to-blue-400 rounded-lg flex items-center justify-center">
            <Bot className="text-white w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <h1 className="font-bold text-gray-900 dark:text-white leading-none">LeadBoost</h1>
            <span className="text-xs text-primary font-medium">Plano Pro</span>
          </div>
          <button onClick={toggle} className="ml-auto md:hidden text-gray-500">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 px-4 flex flex-col gap-1">
          <NavItem view="dashboard" icon={LayoutDashboard} label="Dashboard" />
          <NavItem view="chat" icon={MessageSquare} label="Conversas" />
          <NavItem view="leads" icon={Users} label="Gerenciar Leads" />
          <NavItem view="config" icon={Settings} label="Configurações AI" />
        </nav>

        <div className="p-4 border-t border-gray-200 dark:border-gray-800 flex flex-col gap-1">
          <button 
            onClick={() => {
              setView('help');
              if(window.innerWidth < 768) toggle();
            }}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg w-full transition-colors ${
              currentView === 'help' 
                ? 'bg-primary/10 text-primary dark:bg-primary/20' 
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            <HelpCircle className="w-5 h-5" />
            <span className="font-medium">Ajuda</span>
          </button>
           <button 
             onClick={onLogout}
             className="flex items-center gap-3 px-4 py-3 rounded-lg w-full text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10"
           >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Sair</span>
          </button>
        </div>
      </aside>
    </>
  );
};

const UserProfile: React.FC<{ user: UserProfileData; onUpdate: (u: UserProfileData) => void }> = ({ user, onUpdate }) => {
  const [formData, setFormData] = useState(user);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync local state if parent updates
  useEffect(() => { setFormData(user); }, [user]);

  const handleSave = () => {
    onUpdate(formData);
    alert("Perfil atualizado com sucesso!");
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, avatar: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically call an API
    alert("Senha alterada com sucesso!");
    setIsPasswordModalOpen(false);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-4">
        <div>
          <h2 className="text-3xl font-black text-gray-900 dark:text-white">Meu Perfil</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2">Gerencie suas informações pessoais e preferências.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-bg-card-dark rounded-xl border border-gray-200 dark:border-gray-800 p-6 flex flex-col items-center text-center">
            <div className="relative mb-4 group cursor-pointer" onClick={handleAvatarClick}>
              <div className="w-24 h-24 rounded-full border-4 border-white dark:border-gray-800 shadow-lg overflow-hidden bg-gradient-to-br from-indigo-500 to-purple-600">
                {formData.avatar ? (
                  <img src={formData.avatar} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white text-2xl font-bold opacity-50">
                    {formData.name.charAt(0)}
                  </div>
                )}
              </div>
              <div className="absolute bottom-0 right-0 bg-primary text-white p-1.5 rounded-full shadow-sm group-hover:scale-110 transition-transform">
                <Camera className="w-4 h-4" />
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleFileChange} 
              />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">{formData.name}</h3>
            <p className="text-sm text-gray-500">{formData.email}</p>
            <span className="mt-3 px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">
              {formData.role}
            </span>
          </div>
        </div>

        {/* Forms */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-bg-card-dark rounded-xl border border-gray-200 dark:border-gray-800 p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Informações Pessoais</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Nome Completo</span>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="mt-1 w-full rounded-lg bg-gray-50 dark:bg-bg-dark border border-gray-300 dark:border-gray-700 p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none text-gray-900 dark:text-white"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Empresa</span>
                  <input 
                    type="text" 
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                    className="mt-1 w-full rounded-lg bg-gray-50 dark:bg-bg-dark border border-gray-300 dark:border-gray-700 p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none text-gray-900 dark:text-white"
                  />
                </label>
              </div>
              <label className="block">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</span>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="mt-1 w-full rounded-lg bg-gray-50 dark:bg-bg-dark border border-gray-300 dark:border-gray-700 p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none text-gray-900 dark:text-white"
                />
              </label>
              <div className="flex justify-end">
                <button 
                  onClick={handleSave}
                  className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-dark transition-colors"
                >
                  Salvar Alterações
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-bg-card-dark rounded-xl border border-gray-200 dark:border-gray-800 p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Lock className="w-5 h-5 text-gray-500" /> Segurança
            </h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 dark:text-white text-sm">Senha</p>
                <p className="text-xs text-gray-500">Alterada pela última vez há 3 meses</p>
              </div>
              <button 
                onClick={() => setIsPasswordModalOpen(true)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                Alterar Senha
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Password Change Modal */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-bg-card-dark w-full max-w-md rounded-xl shadow-2xl border border-gray-200 dark:border-gray-800">
            <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Alterar Senha</h3>
              <button onClick={() => setIsPasswordModalOpen(false)} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handlePasswordChange} className="p-6 space-y-4">
              <label className="block">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Senha Atual</span>
                <input type="password" required className="mt-1 w-full rounded-lg bg-gray-50 dark:bg-bg-dark border border-gray-300 dark:border-gray-700 p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none dark:text-white" />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Nova Senha</span>
                <input type="password" required className="mt-1 w-full rounded-lg bg-gray-50 dark:bg-bg-dark border border-gray-300 dark:border-gray-700 p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none dark:text-white" />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Confirmar Nova Senha</span>
                <input type="password" required className="mt-1 w-full rounded-lg bg-gray-50 dark:bg-bg-dark border border-gray-300 dark:border-gray-700 p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none dark:text-white" />
              </label>
              <div className="pt-2 flex justify-end gap-3">
                <button 
                  type="button" 
                  onClick={() => setIsPasswordModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-dark"
                >
                  Atualizar Senha
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Layout Component ---

const Layout: React.FC<{ 
  children: React.ReactNode; 
  currentView: ViewState; 
  setView: (v: ViewState) => void;
  onLogout: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  user: UserProfileData;
  notifications: Notification[];
  markAsRead: (id?: number) => void;
}> = ({ children, currentView, setView, onLogout, isDarkMode, toggleTheme, user, notifications, markAsRead }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 flex font-display">
      <Sidebar 
        currentView={currentView} 
        setView={setView} 
        isOpen={sidebarOpen} 
        toggle={() => setSidebarOpen(!sidebarOpen)}
        onLogout={onLogout}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-bg-dark/80 backdrop-blur-sm sticky top-0 z-30 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
             <button onClick={() => setSidebarOpen(true)} className="md:hidden p-2 text-gray-500">
               <Menu className="w-6 h-6" />
             </button>
             <h2 className="text-lg font-bold capitalize hidden md:block">
               {currentView === 'config' ? 'Configurações' : 
                currentView === 'help' ? 'Ajuda' : 
                currentView === 'profile' ? 'Perfil' :
                currentView}
             </h2>
          </div>
          <div className="flex items-center gap-4">
             {/* Notifications */}
             <div className="relative">
               <button 
                 onClick={() => setShowNotifications(!showNotifications)}
                 className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg relative"
               >
                 <Bell className="w-5 h-5" />
                 {unreadCount > 0 && (
                   <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                 )}
               </button>
               
               {showNotifications && (
                 <>
                   <div className="fixed inset-0 z-10" onClick={() => setShowNotifications(false)}></div>
                   <div className="absolute right-0 top-12 w-80 bg-white dark:bg-bg-card-dark rounded-xl shadow-xl border border-gray-200 dark:border-gray-800 z-20 overflow-hidden">
                     <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
                       <h3 className="font-bold text-sm text-gray-900 dark:text-white">Notificações</h3>
                       <button 
                        onClick={() => markAsRead()}
                        className="text-xs text-primary font-medium hover:underline"
                       >
                         Marcar como lidas
                       </button>
                     </div>
                     <div className="max-h-80 overflow-y-auto">
                       {notifications.length === 0 ? (
                         <div className="p-4 text-center text-xs text-gray-500">Nenhuma notificação.</div>
                       ) : (
                         notifications.map(notif => (
                           <div key={notif.id} className={`p-4 border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 ${!notif.read ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}>
                              <div className="flex justify-between items-start mb-1">
                                <p className="text-sm font-semibold text-gray-800 dark:text-white">{notif.title}</p>
                                <span className="text-[10px] text-gray-400">{notif.time}</span>
                              </div>
                              <p className="text-xs text-gray-500 dark:text-gray-400">{notif.message}</p>
                           </div>
                         ))
                       )}
                     </div>
                     <div className="p-3 text-center border-t border-gray-200 dark:border-gray-800">
                        <button className="text-xs text-gray-500 hover:text-gray-800 dark:hover:text-white font-medium">Ver todas</button>
                     </div>
                   </div>
                 </>
               )}
             </div>

             {/* User Profile */}
             <div className="relative">
               <div 
                 onClick={() => setShowProfileMenu(!showProfileMenu)}
                 className="w-9 h-9 rounded-full border-2 border-white dark:border-gray-700 shadow-sm cursor-pointer hover:scale-105 transition-transform overflow-hidden bg-gradient-to-br from-indigo-500 to-purple-600"
               >
                 {user.avatar ? (
                   <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                 ) : (
                   <div className="w-full h-full flex items-center justify-center text-white text-xs font-bold opacity-50">
                     {user.name.charAt(0)}
                   </div>
                 )}
               </div>

               {showProfileMenu && (
                 <>
                   <div className="fixed inset-0 z-10" onClick={() => setShowProfileMenu(false)}></div>
                   <div className="absolute right-0 top-12 w-56 bg-white dark:bg-bg-card-dark rounded-xl shadow-xl border border-gray-200 dark:border-gray-800 z-20 overflow-hidden py-1">
                     <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                        <p className="text-sm font-bold text-gray-900 dark:text-white">{user.name}</p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                     </div>
                     <button 
                       onClick={() => {
                         setView('profile');
                         setShowProfileMenu(false);
                       }}
                       className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center gap-2"
                     >
                        <User className="w-4 h-4" /> Meu Perfil
                     </button>
                     <button 
                       onClick={toggleTheme}
                       className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center gap-2"
                     >
                        {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                        {isDarkMode ? 'Modo Claro' : 'Modo Escuro'}
                     </button>
                     <div className="border-t border-gray-100 dark:border-gray-800 my-1"></div>
                     <button 
                       onClick={onLogout}
                       className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 flex items-center gap-2"
                     >
                        <LogOut className="w-4 h-4" /> Sair
                     </button>
                   </div>
                 </>
               )}
             </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('login');
  const [isDarkMode, setIsDarkMode] = useState(true);
  
  // Global user state
  const [user, setUser] = useState<UserProfileData>({
    name: 'Usuário Pro',
    email: 'usuario@leadboost.ai',
    role: 'Administrador',
    company: 'Minha Empresa Ltda',
    avatar: undefined
  });

  // Global state for API Keys to persist between views
  const [apiKeys, setApiKeys] = useState<ApiKeys>({
    openai: '',
    google: ''
  });

  // Global state for Evolution API configuration
  const [evolutionConfig, setEvolutionConfig] = useState<EvolutionConfig>({
    baseUrl: '',
    apiKey: '',
    instanceName: '',
    webhookUrl: ''
  });

  // Global Stages State
  const [funnelStages, setFunnelStages] = useState<FunnelStage[]>(initialStages);

  // AI Configuration States
  const [selectedModel, setSelectedModel] = useState<string>('gemini-pro');
  const [systemPrompt, setSystemPrompt] = useState<string>('Você é um assistente virtual especializado em vendas B2B. Seu objetivo é qualificar leads e agendar demonstrações.');

  // Load configuration from localStorage on mount
  useEffect(() => {
    try {
      const savedConfig = localStorage.getItem('leadboost_ai_config');
      if (savedConfig) {
        const config = JSON.parse(savedConfig);
        if (config.apiKeys) {
          setApiKeys(config.apiKeys);
        }
        if (config.stages && Array.isArray(config.stages)) {
          setFunnelStages(config.stages);
        }
        if (config.selectedModel) {
          setSelectedModel(config.selectedModel);
        }
        if (config.systemPrompt) {
          setSystemPrompt(config.systemPrompt);
        }
        if (config.evolutionConfig) {
          setEvolutionConfig(config.evolutionConfig);
        }
      }

      // Carregar leads do localStorage
      const savedLeads = localStorage.getItem('leadboost_leads');
      if (savedLeads) {
        const parsedLeads = JSON.parse(savedLeads);
        if (Array.isArray(parsedLeads) && parsedLeads.length > 0) {
          setLeads(parsedLeads);
        }
      }
    } catch (error) {
      console.error('Erro ao carregar configurações salvas:', error);
    }
  }, []);

  // Global Leads State
  const [leads, setLeads] = useState<Lead[]>(initialLeads);

  // Salvar leads no localStorage quando atualizados
  useEffect(() => {
    try {
      localStorage.setItem('leadboost_leads', JSON.stringify(leads));
    } catch (error) {
      console.error('Erro ao salvar leads:', error);
    }
  }, [leads]);

  // Global Notifications State
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  const markNotificationsAsRead = (id?: number) => {
    if (id) {
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    } else {
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    }
  };

  useEffect(() => {
    // Sync state with html class on mount/change
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleLogout = () => {
    setCurrentView('login');
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  if (currentView === 'login') {
    return <LoginView onLogin={() => setCurrentView('dashboard')} />;
  }

  return (
    <Layout 
      currentView={currentView} 
      setView={setCurrentView} 
      onLogout={handleLogout}
      isDarkMode={isDarkMode}
      toggleTheme={toggleTheme}
      user={user}
      notifications={notifications}
      markAsRead={markNotificationsAsRead}
    >
      {currentView === 'dashboard' && <Dashboard />}
      {currentView === 'chat' && <ChatInterface evolutionConfig={evolutionConfig} leads={leads} onUpdateLeads={setLeads} />}
      {currentView === 'leads' && <LeadManager leads={leads} setLeads={setLeads} onNavigateToChat={() => setCurrentView('chat')} />}
      {currentView === 'config' && (
        <AgentConfig 
          apiKeys={apiKeys} 
          setApiKeys={setApiKeys} 
          stages={funnelStages} 
          setStages={setFunnelStages}
          selectedModel={selectedModel}
          setSelectedModel={setSelectedModel}
          systemPrompt={systemPrompt}
          setSystemPrompt={setSystemPrompt}
          evolutionConfig={evolutionConfig}
          setEvolutionConfig={setEvolutionConfig}
        />
      )}
      {currentView === 'help' && <HelpCenter />}
      {currentView === 'profile' && <UserProfile user={user} onUpdate={setUser} />}
    </Layout>
  );
}