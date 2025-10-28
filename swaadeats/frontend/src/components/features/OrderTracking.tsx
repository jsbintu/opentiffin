'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircleIcon,
  ClockIcon,
  TruckIcon,
  MapPinIcon
} from '@heroicons/react/24/solid';
import { io, Socket } from 'socket.io-client';

interface OrderStatus {
  id: string;
  status: 'preparing' | 'cooking' | 'ready' | 'out_for_delivery' | 'delivered';
  estimatedTime: number;
  currentLocation?: string;
  driverName?: string;
  driverPhone?: string;
}

export function OrderTracking({ orderId }: { orderId: string }) {
  const [orderStatus, setOrderStatus] = useState<OrderStatus | null>(null);
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    // Initialize socket connection
    const newSocket = io('http://localhost:12001');
    setSocket(newSocket);

    // Join order room for real-time updates
    newSocket.emit('join_order', orderId);

    // Listen for order updates
    newSocket.on('order_update', (data: OrderStatus) => {
      setOrderStatus(data);
    });

    // Simulate initial order status
    setOrderStatus({
      id: orderId,
      status: 'preparing',
      estimatedTime: 30,
      currentLocation: 'Kitchen',
      driverName: 'Raj Singh',
      driverPhone: '+1 (416) 555-0123'
    });

    return () => {
      newSocket.disconnect();
    };
  }, [orderId]);

  const statusSteps = [
    { key: 'preparing', label: 'Order Confirmed', icon: CheckCircleIcon },
    { key: 'cooking', label: 'Preparing Food', icon: ClockIcon },
    { key: 'ready', label: 'Ready for Pickup', icon: CheckCircleIcon },
    { key: 'out_for_delivery', label: 'Out for Delivery', icon: TruckIcon },
    { key: 'delivered', label: 'Delivered', icon: MapPinIcon },
  ];

  const getCurrentStepIndex = () => {
    if (!orderStatus) return 0;
    return statusSteps.findIndex(step => step.key === orderStatus.status);
  };

  if (!orderStatus) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-8 bg-gray-200 rounded w-1/2 mb-6"></div>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                <div className="h-4 bg-gray-200 rounded w-1/3"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Tracking</h2>
        <p className="text-gray-600">Order #{orderId}</p>
        <div className="mt-4 flex items-center space-x-2">
          <ClockIcon className="w-5 h-5 text-orange-500" />
          <span className="text-sm text-gray-600">
            Estimated delivery: {orderStatus.estimatedTime} minutes
          </span>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="space-y-6">
        {statusSteps.map((step, index) => {
          const isCompleted = index <= getCurrentStepIndex();
          const isCurrent = index === getCurrentStepIndex();
          const StepIcon = step.icon;

          return (
            <motion.div
              key={step.key}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center space-x-4"
            >
              <div className={`relative flex items-center justify-center w-10 h-10 rounded-full ${
                isCompleted 
                  ? 'bg-green-500 text-white' 
                  : isCurrent 
                    ? 'bg-orange-500 text-white animate-pulse' 
                    : 'bg-gray-200 text-gray-400'
              }`}>
                <StepIcon className="w-5 h-5" />
                {index < statusSteps.length - 1 && (
                  <div className={`absolute top-10 left-1/2 transform -translate-x-1/2 w-0.5 h-8 ${
                    isCompleted ? 'bg-green-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
              <div className="flex-1">
                <h3 className={`font-semibold ${
                  isCompleted ? 'text-green-600' : isCurrent ? 'text-orange-600' : 'text-gray-400'
                }`}>
                  {step.label}
                </h3>
                {isCurrent && (
                  <p className="text-sm text-gray-600 mt-1">
                    {orderStatus.currentLocation && `Location: ${orderStatus.currentLocation}`}
                  </p>
                )}
              </div>
              {isCurrent && (
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-3 h-3 bg-orange-500 rounded-full"
                />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Driver Info */}
      {orderStatus.status === 'out_for_delivery' && orderStatus.driverName && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 p-4 bg-orange-50 rounded-xl"
        >
          <h4 className="font-semibold text-gray-900 mb-2">Your Delivery Partner</h4>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">{orderStatus.driverName}</p>
              <p className="text-sm text-gray-600">{orderStatus.driverPhone}</p>
            </div>
            <button className="bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-orange-600 transition-colors">
              Call Driver
            </button>
          </div>
        </motion.div>
      )}

      {/* Live Map Placeholder */}
      {orderStatus.status === 'out_for_delivery' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 h-48 bg-gray-100 rounded-xl flex items-center justify-center"
        >
          <div className="text-center">
            <MapPinIcon className="w-12 h-12 text-orange-500 mx-auto mb-2" />
            <p className="text-gray-600">Live tracking map would appear here</p>
            <p className="text-sm text-gray-500">Integration with Google Maps/Mapbox</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}