'use client';

import { useState, useCallback } from 'react';
import Header from '@/components/Header';
import CountdownGrid from '@/components/Countdowngrid';
import EventModal from '@/components/Eventmodal';
import { CountdownEvent } from '@/lib/types';
import { useCountdowns } from '@/hooks/useCountdoown';

export default function Home() {
  const { events, addEvent, updateEvent, deleteEvent, loaded } = useCountdowns();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CountdownEvent | undefined>();

  const openAdd = useCallback(() => {
    setEditingEvent(undefined);
    setModalOpen(true);
  }, []);

  const openEdit = useCallback((event: CountdownEvent) => {
    setEditingEvent(event);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setEditingEvent(undefined);
  }, []);

  const handleSubmit = useCallback(
    (data: Omit<CountdownEvent, 'id' | 'createdAt'>) => {
      if (editingEvent) {
        updateEvent(editingEvent.id, data);
      } else {
        addEvent(data);
      }
      closeModal();
    },
    [editingEvent, addEvent, updateEvent, closeModal]
  );

  if (!loaded) {
    return (
      <div className="loading-screen">
        <div className="loading-orb" />
      </div>
    );
  }

  return (
    <div className="app">
      <div className="stars-bg" aria-hidden="true" />

      <Header eventCount={events.length} onAdd={openAdd} />

      <CountdownGrid
        events={events}
        onAdd={openAdd}
        onEdit={openEdit}
        onDelete={deleteEvent}
      />

      <EventModal
        isOpen={modalOpen}
        editingEvent={editingEvent}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </div>
  );
}