import React from 'react'

function DateTime() {
  const now = new Date();
  const day = now.toLocaleDateString('en-US', { weekday: 'short' }).toLowerCase();
  const month = now.toLocaleDateString('en-US', { month: 'short' }).toLowerCase();
  const date = now.getDate();
  const time = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  const formatted = `${day.charAt(0).toUpperCase() + day.slice(1)} ${month.charAt(0).toUpperCase() + month.slice(1)} ${date} ${time}`;

  return (
    <div>
      {formatted}
    </div>
  )
}

export default DateTime
Date