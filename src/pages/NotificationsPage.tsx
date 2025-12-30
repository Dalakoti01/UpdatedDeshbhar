import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, CheckCircle, AlertCircle, FileText, Briefcase, Check } from 'lucide-react';
import { useNotificationsStore } from '../store/notificationsStore';

const NotificationsPage: React.FC = () => {
  const { 
    notifications, 
    unreadCount, 
    loading, 
    error, 
    fetchNotifications, 
    markAsRead, 
    markAllAsRead 
  } = useNotificationsStore();
  
  const [filter, setFilter] = useState<string | null>(null);
  
  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);
  
  const getFilteredNotifications = () => {
    if (!filter) return notifications;
    return notifications.filter(notification => notification.type === filter);
  };
  
  const getIcon = (type: string) => {
    switch (type) {
      case 'job':
        return <Briefcase size={18} className="text-primary" />;
      case 'result':
        return <CheckCircle size={18} className="text-success" />;
      case 'admitCard':
        return <FileText size={18} className="text-accent" />;
      case 'system':
        return <AlertCircle size={18} className="text-warning" />;
      default:
        return <Bell size={18} />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-neutral-900">Notifications</h1>
        
        {unreadCount > 0 && (
          <button 
            onClick={markAllAsRead}
            className="btn btn-ghost text-sm"
          >
            <Check size={16} className="mr-2" /> Mark All as Read
          </button>
        )}
      </div>
      
      <div className="flex space-x-2 mb-6 overflow-x-auto pb-2">
        <button
          className={`px-4 py-2 rounded-full text-sm font-medium ${
            !filter 
              ? 'bg-primary text-white' 
              : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
          }`}
          onClick={() => setFilter(null)}
        >
          All
        </button>
        <button
          className={`px-4 py-2 rounded-full text-sm font-medium ${
            filter === 'job' 
              ? 'bg-primary text-white' 
              : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
          }`}
          onClick={() => setFilter('job')}
        >
          Jobs
        </button>
        <button
          className={`px-4 py-2 rounded-full text-sm font-medium ${
            filter === 'result' 
              ? 'bg-primary text-white' 
              : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
          }`}
          onClick={() => setFilter('result')}
        >
          Results
        </button>
        <button
          className={`px-4 py-2 rounded-full text-sm font-medium ${
            filter === 'admitCard' 
              ? 'bg-primary text-white' 
              : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
          }`}
          onClick={() => setFilter('admitCard')}
        >
          Admit Cards
        </button>
        <button
          className={`px-4 py-2 rounded-full text-sm font-medium ${
            filter === 'system' 
              ? 'bg-primary text-white' 
              : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
          }`}
          onClick={() => setFilter('system')}
        >
          System
        </button>
      </div>
      
      {loading ? (
        <div className="text-center p-8">
          <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-2 text-neutral-600">Loading notifications...</p>
        </div>
      ) : error ? (
        <div className="bg-error-light text-error p-4 rounded-lg">
          {error}
        </div>
      ) : getFilteredNotifications().length === 0 ? (
        <div className="text-center p-8">
          <Bell size={48} className="text-neutral-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">No notifications</h2>
          <p className="text-neutral-600">
            {filter 
              ? `You don't have any ${filter} notifications yet.` 
              : "You don't have any notifications yet."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {getFilteredNotifications().map(notification => (
            <div 
              key={notification.id} 
              className={`card p-4 border-l-4 ${
                notification.isRead 
                  ? 'border-l-neutral-200' 
                  : 'border-l-primary bg-primary-light/10'
              }`}
              onClick={() => {
                if (!notification.isRead) {
                  markAsRead(notification.id);
                }
              }}
            >
              <div className="flex items-start">
                <div className="p-2 rounded-full bg-white mr-4">
                  {getIcon(notification.type)}
                </div>
                
                <div className="flex-1">
                  <div className="flex justify-between">
                    <h3 className="font-medium text-neutral-900">{notification.title}</h3>
                    <span className="text-xs text-neutral-500">{notification.date}</span>
                  </div>
                  <p className="text-neutral-700 mt-1">{notification.message}</p>
                  
                  {notification.link && (
                    <Link 
                      to={notification.link} 
                      className="text-primary hover:text-primary-dark text-sm font-medium mt-2 inline-block"
                    >
                      View Details
                    </Link>
                  )}
                </div>
                
                {!notification.isRead && (
                  <span className="h-2 w-2 rounded-full bg-primary flex-shrink-0 mt-2"></span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationsPage;