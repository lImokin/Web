import { useState, useEffect } from "react";

// Интерфейс для типизации данных
interface WeatherData {
  location: {
    name: string;
    country: string;
  };
  current: {
    temp_c: number;
    condition: {
      text: string;
    };
  };
}

function WeatherWidget() {
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        setError(null);
        // ЗАМЕНИТЕ YOUR_KEY на свой ключ от weatherapi.com
        const response = await fetch(
          "https://api.weatherapi.com/v1/current.json?key=04e7ed9c1257491092293301252712&q=Москва&lang=ru"
        );
        if (!response.ok) {
          if (response.status >= 400 && response.status < 500) {
            throw new Error("Не удалось получить данные о погоде. Проверьте настройки.");
          } else if (response.status >= 500) {
            throw new Error("Сервер погодного сервиса сейчас недоступен. Попробуйте позже.");
          }
        }
        const json = await response.json();
        setData(json);
      } catch (err: any) {
        if (err.name === "TypeError") {
          setError("Нет соединения с интернетом. Проверьте подключение.");
        } else {
          setError("Ошибка получения данных о погоде.");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
  }, []);

  if (loading) {
    return <div>Загрузка...</div>;
  }

  if (error) {
    return <div style={{ color: "red" }}>{error}</div>;
  }

  if (!data) {
    return <div>Нет данных о погоде.</div>;
  }

  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 8, padding: 16, maxWidth: 300 }}>
      <div style={{ fontSize: 32 }}>{data.current.temp_c}°C</div>
      <div style={{ color: "#444", margin: "8px 0" }}>{data.current.condition.text}</div>
      <div style={{ fontWeight: "bold" }}>
        {data.location.name}, {data.location.country}
      </div>
    </div>
  );
}

export default WeatherWidget;

